async function verifyEVFourth(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #ev4-study fieldset, #ev4-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/EV101/EV101-M4-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#ev4-study input[name="ev4-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#ev4-study button').click();
  const feedback = async () => t.innerText('#ev4-feedback');
  const save = async (name, terms = []) => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#ev4-save')]);
    check(download.suggestedFilename()==='EV101-M4-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('Leviticus 19') && content.includes('No credit') &&
      content.includes('EV101-M4-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    check(terms.every(x=>content.includes(x)), 'Rewritten evidence');
    if(name==='assessment') check(content.includes('Luke 10:35 and 37, World English Bible Classic.') && content.includes('Unscored passage study'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EV101');
    await go('Start comparing interpretations',1);
    await t.locator('#ev4-open').waitFor({state:'attached'});
    check(await t.locator('#ev4-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#ev4-open summary').press('Enter');
    check((await t.innerText('#ev4-open details[open]')).includes('Luke 10:34–35'),'Check title');
    await go('Compare the two titles',2);
    const summary=t.locator('#ev4-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#ev4-case details[open]').innerText()).includes('Leviticus'),'Keyboard reveal');
    await fit();
    await go('Sort six reading claims',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    check(!await t.locator('#ev4-repair').isVisible(),'No hints before first check');
    await fill([0,0,2,2,1,0]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Planning is a conclusion'),'Practice explanation');
    await fit();
    await pick(1,1);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    const revision=t.locator('[name="ev4-rewrite"]');
    const claim=t.locator('[name="ev4-claim"]');
    const priest='Luke 10:31 · He passed by. His motive is unstated. <em>Check</em>';
    const village='Luke 10:33 · The Samaritan felt compassion. No village is given.';
    await revision.fill(priest);check(!await feedback(),'Stale rewrite');
    await claim.selectOption('1');check(!await revision.inputValue(),'Separate drafts');
    await revision.fill(village);await claim.selectOption('0');
    check(await revision.inputValue()===priest,'Restore draft');
    await submit();await fit();
    const terms=[priest,village,'his reason unstated','no home village','Unscored rewrite'];
    const review=await feedback();
    check(terms.every(x=>review.includes(x))&&review.includes('6/6')&&!await t.locator('#ev4-feedback em').count(),'Unscored plain text comparison');
    await save('practice',terms);
    await t.locator('#ev4-retry').press('Enter');
    check(!await feedback()&&await revision.inputValue()===priest,'Retain revision on retry');
    await go('Take the interpretation assessment',4);
    await fill([1,0,1,1,0]);
    await t.fill('#ev4-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='Luke 10:35 and 37, World English Bible Classic. The parable connects mercy to practical action.';
    await t.fill('#ev4-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('The earlier instruction'),'Context passage');
    await fit();
    await t.click('#ev4-retry');
    check(!await feedback() && await t.locator('#ev4-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#ev4-study textarea')===note,'Keep passage study');
    await fill([1,0,2,1,0]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.fill('#ev4-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the titles',1);
  }
  return 'EV101-M4 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyEVFourth(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
