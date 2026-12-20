async function verifyTRAssumptions(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #tra-study fieldset, #tra-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/TR103/TR103-M4-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#tra-study input[name="tra-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#tra-study button').click();
  const feedback = async () => t.innerText('#tra-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#tra-save')]);
    check(download.suggestedFilename()==='TR103-M4-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('GOV.UK · Plan user research') && content.includes('No credit') &&
      content.includes('TR103-M4-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    check(content.includes('Attempt 2') && content.includes('Previous score '+(name==='assessment'?'4/5':'5/6')), 'Attempt record');
    if(name==='assessment') check(content.includes('Selected scenario') && content.includes('9 paying shops at €5.00') && content.includes('Weekly result −€3.00') && content.includes('maximum unit cost') && content.includes('Worked answer') && content.includes('Version A had nine correct and one false-ready error. Revise before advancing.') && content.includes('Unscored delivery plan'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/TR103');
    await go('Start the message test',1);
    await t.locator('#tra-open').waitFor({state:'attached'});
    check(await t.locator('#tra-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#tra-open summary').press('Enter');
    check((await t.innerText('#tra-open details[open]')).includes('eight'),'Opening reveal');
    await go('Audit the test log',2);
    const summary=t.locator('#tra-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#tra-case details[open]').innerText()).includes('false-ready'),'Keyboard reveal');
    await t.selectOption('#tra-input','10');
    check((await t.innerText('#tra-result')).includes('100% correct. Other outcomes 0. Plan another supervised test'),'Changed assumption');
    await fit();
    await go('Review the decisions',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([0,2,2,0,1,2]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('One false'),'Practice explanation');
    await fit();
    await pick(1,1);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the assumptions assessment',4);
    const result=()=>t.innerText('#tra-model');
    const cost=cents=>t.selectOption('#tra-unit',String(cents));
    const volume=units=>t.selectOption('#tra-shops',String(units));
    check((await result()).includes('Weekly result €12.00'),'Original cost');
    await cost(520);check((await result()).includes('Exactly break-even'),'Capacity threshold');
    await cost(530);check((await result()).includes('Weekly result −€1.00')&&(await result()).includes('11 shops. Beyond capacity'),'Threshold crossed');
    await cost(1000);check((await result()).includes('No volume covers'),'Zero contribution');
    await cost(1100);check((await result()).includes('Weekly result −€58.00'),'Negative contribution');
    await cost(500);await volume(9);check((await result()).includes('10 shops. Within capacity'),'Whole units');
    await fill([1,0,0,1,0]);
    await t.fill('#tra-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='Version A had nine correct and one false-ready error. Revise before advancing.';
    await t.fill('#tra-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('An abandoned'),'Assessment explanation');
    await fit();
    await t.click('#tra-retry');
    check(!await feedback() && await t.locator('#tra-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#tra-study textarea')===note,'Keep delivery plan');
    await fill([1,0,2,1,0]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    check((await feedback()).includes('no count of paying shops'),'Separate evidence');
    await volume(8);check(!await feedback(),'Stale scenario export');
    await submit();check((await feedback()).includes('Attempt 3'),'Revised scenario');
    await t.fill('#tra-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the message test',1);
  }
  return 'TR103-M4 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyTRAssumptions(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
