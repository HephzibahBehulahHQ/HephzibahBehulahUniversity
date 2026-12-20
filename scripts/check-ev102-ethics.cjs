async function verifyEVEthics(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #ev23-study fieldset, #ev23-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/EV102/EV102-M3-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#ev23-study input[name="ev23-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#ev23-study button').click();
  const feedback = async () => t.innerText('#ev23-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#ev23-save')]);
    check(download.suggestedFilename()==='EV102-M3-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('Markkula Center · A Framework for Ethical Decision Making') && content.includes('No credit') &&
      content.includes('EV102-M3-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    check(content.includes('Attempt 2') && content.includes('Previous score '+(name==='assessment'?'4/5':'5/6')), 'Attempt record');
    if(name==='assessment') check(content.includes('Worked answer') && content.includes('My reading is provisional. I need to check the second source.') && content.includes('Unscored case analysis'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EV102');
    await go('Start ethical frameworks',1);
    await t.locator('#ev23-open').waitFor({state:'attached'});
    check(await t.locator('#ev23-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#ev23-open summary').press('Enter');
    check((await t.innerText('#ev23-open details[open]')).includes('A uniform online'),'Opening reveal');
    await go('Examine the case',2);
    const summary=t.locator('#ev23-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#ev23-case details[open]').innerText()).includes('Chi used an'),'Keyboard reveal');
    await fit();
    await go('Sort the evidence',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([0,2,2,0,1,2]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('Consequences include losses'),'Practice explanation');
    await fit();
    await pick(1,1);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the module assessment',4);
    await fill([1,2,1,1,2]);
    await t.fill('#ev23-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='My reading is provisional. I need to check the second source.';
    await t.fill('#ev23-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('The predicted loss'),'Assessment explanation');
    await fit();
    await t.click('#ev23-retry');
    check(!await feedback() && await t.locator('#ev23-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#ev23-study textarea')===note,'Keep case analysis');
    await fill([1,2,0,1,2]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.fill('#ev23-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the opening',1);
  }
  return 'EV102-M3 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyEVEthics(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
