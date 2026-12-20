async function verifyAIVersions(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #aig-study fieldset, #aig-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/AI201/AI201-M3-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#aig-study input[name="aig-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#aig-study button').click();
  const feedback = async () => t.innerText('#aig-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#aig-save')]);
    check(download.suggestedFilename()==='AI201-M3-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('Pro Git · Recording changes') && content.includes('No credit') &&
      content.includes('AI201-M3-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    check(content.includes('Attempt 2') && content.includes('Previous score '+(name==='assessment'?'4/5':'5/6')), 'Attempt record');
    if(name==='assessment') check(content.includes('Worked answer') && content.includes('B loses remaining. D first shows the mismatch in the displayed example.') && content.includes('Unscored review note'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/AI201');
    await go('Start the history review',1);
    await t.locator('#aig-open').waitFor({state:'attached'});
    check(await t.locator('#aig-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#aig-open summary').press('Enter');
    check((await t.innerText('#aig-open details[open]')).includes('A merge can'),'Opening reveal');
    await go('Replay the snapshots',2);
    const summary=t.locator('#aig-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#aig-case details[open]').innerText()).includes('The merged provider'),'Keyboard reveal');
    check((await t.innerText('#aig-case pre code')).includes('function calculate'), 'Runnable listing');
    await t.selectOption('#aig-input','5');
    check((await t.innerText('#aig-result')).includes('E · pass 3'),'Changed assumption');
    await fit();
    await go('Classify the changes',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([0,2,2,1,0,2]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('The staged snapshot'),'Practice explanation');
    await fit();
    await pick(1,1);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the version assessment',4);
    await fill([0,1,0,0,1]);
    await t.fill('#aig-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='B loses remaining. D first shows the mismatch in the displayed example.';
    await t.fill('#aig-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('The combined provider'),'Assessment explanation');
    await fit();
    await t.click('#aig-retry');
    check(!await feedback() && await t.locator('#aig-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#aig-study textarea')===note,'Keep review note');
    await fill([0,1,2,0,1]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.fill('#aig-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the history',1);
  }
  return 'AI201-M3 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyAIVersions(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
