async function verifyAIIntegration(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #aix-study fieldset, #aix-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/AI201/AI201-M4-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#aix-study input[name="aix-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#aix-study button').click();
  const feedback = async () => t.innerText('#aix-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#aix-save')]);
    check(download.suggestedFilename()==='AI201-M4-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('Node.js · Test runner') && content.includes('No credit') &&
      content.includes('AI201-M4-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    check(content.includes('Attempt 2') && content.includes('Previous score '+(name==='assessment'?'4/5':'5/6')), 'Attempt record');
    if(name==='assessment') check(content.includes('Worked answer') && content.includes('An exact fit returns ok 0. A missing remaining field must produce a contract error.') && content.includes('Unscored integration report'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/AI201');
    await go('Start the integration lab',1);
    await t.locator('#aix-open').waitFor({state:'attached'});
    check(await t.locator('#aix-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#aix-open summary').press('Enter');
    check((await t.innerText('#aix-open details[open]')).includes('A fallback of zero'),'Opening reveal');
    await go('Run the booking pipeline',2);
    const summary=t.locator('#aix-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#aix-case details[open]').innerText()).includes('A text request'),'Keyboard reveal');
    check((await t.innerText('#aix-case pre code')).includes('function calculate'), 'Runnable listing');
    await t.selectOption('#aix-input','6');
    check((await t.innerText('#aix-result')).includes('invalid · calls 0'),'Changed assumption');
    await fit();
    await go('Select the test evidence',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([0,0,1,0,1,2]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('The strict validator'),'Practice explanation');
    await fit();
    await pick(1,2);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the integration assessment',4);
    await fill([1,0,0,1,0]);
    await t.fill('#aix-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='An exact fit returns ok 0. A missing remaining field must produce a contract error.';
    await t.fill('#aix-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('Status distinguishes equal'),'Assessment explanation');
    await fit();
    await t.click('#aix-retry');
    check(!await feedback() && await t.locator('#aix-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#aix-study textarea')===note,'Keep integration report');
    await fill([1,0,2,1,0]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.fill('#aix-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the pipeline',1);
  }
  return 'AI201-M4 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyAIIntegration(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
