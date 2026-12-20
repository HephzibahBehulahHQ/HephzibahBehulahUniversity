async function verifyReferralStudy(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #evr-study fieldset, #evr-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/EV104/EV104-M4-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#evr-study input[name="evr-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#evr-study button').click();
  const feedback = async () => t.innerText('#evr-feedback');
  const save = async (name,selector='#evr-save') => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click(selector)]);
    check(download.suggestedFilename()==='EV104-M4-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('Good Things Foundation') && content.includes('No credit') &&
      content.includes('EV104-M4-L'+(name!=='practice'?4:3)) && content.includes(name!=='practice'?'5/5':'6/6'), 'Record metadata');
    if(name==='handover'){
      check(['Check the Thursday session','Unscored revision','One tutor remains','One request would go unmet','Worked comparison','Thursday reply'].every(value=>content.includes(value)),'Both drafts and capacity');
    }else check(!content.includes('Unscored revision'),'Separate records');
    if(name==='assessment') check(content.includes('Check the Thursday session with the supervisor. An enquiry is still pending.') && content.includes('Unscored team proposal'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EV104');
    await go('Start the referral study',1);
    await t.locator('#evr-open').waitFor({state:'attached'});
    check(await t.locator('#evr-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#evr-open summary').press('Enter');
    check((await t.innerText('#evr-open details[open]')).includes('No booking'),'Opening reveal');
    await go('Trace the handover',2);
    const summary=t.locator('#evr-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#evr-case details[open]').innerText()).includes('Thursday'),'Keyboard reveal');
    await fit();
    await go('Sort the service updates',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([0,2,2,1,0,2]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('An introduction'),'Practice explanation');
    await fit();
    await pick(1,1);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the referral assessment',4);
    const later=t.locator('#evr-revision'),draft=t.locator('#evr-change textarea');
    const compare=()=>t.locator('#evr-change button').press('Enter');
    const revision=()=>t.innerText('#evr-comparison');
    check(!await later.isVisible(),'Hide reply until initial proposal');
    await fill([2,0,2,2,0]);
    await t.fill('#evr-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='Check the Thursday session with the supervisor. An enquiry is still pending.';
    await t.fill('#evr-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('A message'),'Assessment explanation');
    await fit();
    check(await later.isVisible(),'Reveal visitor correction');
    await draft.fill('   ');await compare();check(!await revision(),'Reject empty revision');
    await draft.fill(note);await compare();check(!await revision(),'Reject repeated draft');
    const edit='One tutor remains for two requests. No booking yet. Coordinator checks by 1 pm.';
    await draft.fill(edit);await compare();
    check((await revision()).includes('One request would go unmet'),'Capacity evidence');
    await t.click('#evr-retry');
    check(!await later.isVisible(),'Hide stale revision');
    check(!await feedback() && await t.locator('#evr-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#evr-study textarea')===note,'Keep team proposal');
    await fill([2,0,1,2,0]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    check(await draft.inputValue()===edit&&!await revision(),'Keep draft but clear old comparison');
    await compare();await fit();
    check((await revision()).includes('Keep the referral pending')&&(await revision()).includes('Do not send details elsewhere'),'Permission and status');
    await save('handover','#evr-comparison button');
    await draft.fill(edit+' Updated.');check(!await revision()&&(await feedback()).includes('5/5'),'Clear comparison only');
    await t.fill('#evr-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the welcome desk',1);
  }
  return 'EV104-M4 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyReferralStudy(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
