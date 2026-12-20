async function verifyAIValidation(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #aiv-study fieldset, #aiv-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/AI201/AI201-M2-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#aiv-study input[name="aiv-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#aiv-study button').click();
  const feedback = async () => t.innerText('#aiv-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#aiv-save')]);
    check(download.suggestedFilename()==='AI201-M2-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('MDN · Number.isInteger') && content.includes('No credit') &&
      content.includes('AI201-M2-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    check(content.includes('Attempt 2') && content.includes('Previous score '+(name==='assessment'?'4/5':'5/6')), 'Attempt record');
    if(name==='assessment') check(content.includes('Worked answer') && content.includes('Zero requested fails seats. Zero available may produce a valid full result.') && content.includes('Unscored validation report'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/AI201');
    await go('Start the validation study',1);
    await t.locator('#aiv-open').waitFor({state:'attached'});
    check(await t.locator('#aiv-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#aiv-open summary').press('Enter');
    check((await t.innerText('#aiv-open details[open]')).includes('Zero availability'),'Opening reveal');
    await go('Run the validation cases',2);
    const summary=t.locator('#aiv-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#aiv-case details[open]').innerText()).includes('One seat requested'),'Keyboard reveal');
    check((await t.innerText('#aiv-case pre code')).includes('function calculate'), 'Runnable listing');
    await t.selectOption('#aiv-input','8');
    check((await t.innerText('#aiv-result')).includes('available'),'Changed assumption');
    await fit();
    await go('Classify the outcomes',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([1,1,2,0,2,1]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('Text fails the'),'Practice explanation');
    await fit();
    await pick(1,0);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the validation assessment',4);
    await fill([2,0,2,2,0]);
    await t.fill('#aiv-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='Zero requested fails seats. Zero available may produce a valid full result.';
    await t.fill('#aiv-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('The seats check'),'Assessment explanation');
    await fit();
    await t.click('#aiv-retry');
    check(!await feedback() && await t.locator('#aiv-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#aiv-study textarea')===note,'Keep validation report');
    await fill([2,0,1,2,0]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.fill('#aiv-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the input rules',1);
  }
  return 'AI201-M2 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyAIValidation(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
