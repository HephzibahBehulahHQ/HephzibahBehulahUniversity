async function verifyListening(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #listen-study fieldset, #listen-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/EV104/EV104-M1-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#listen-study input[name="listen-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#listen-study button').click();
  const feedback = async () => t.innerText('#listen-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#listen-save')]);
    check(download.suggestedFilename()==='EV104-M1-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('Fictional classroom practice') && content.includes('No credit') &&
      content.includes('EV104-M1-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'4/4'), 'Record metadata');
    if(name==='practice') check(content.includes('Unscored listening check') && content.includes('Just the opening lines, right?') && content.includes('Then the others can start setting up.') && !content.includes('Fictional prompt. Jo'), 'Practice draft and source');
    if(name==='assessment') check(content.includes('Fictional prompt. Jo') && !content.includes('Unscored listening check') && content.includes('No photos. I can help for five minutes.') && content.includes('Unscored fictional reply'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EV104');
    await go('Start the listening study',1);
    await t.locator('article video').first().waitFor({state:'attached'});
    check((await t.innerText('article')).includes('Listen for the correction'), 'Film companion');
    await go('Explore the table case',2);
    const summary=t.locator('#listen-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#listen-case details[open]').innerText()).includes('Quiet matters'),'Keyboard reveal');
    await fit();
    await go('Practise the club conversation',3);
    await submit();
    check(!await feedback(),'Incomplete dialogue');
    const second=t.locator('#listen-study fieldset').nth(1);
    check((await second.locator('legend').innerText()).includes('I need quiet for the opening lines.'),'Sam speaks before the choices');
    const draft=second.locator('textarea');
    await fill([1,0,0,1]);
    await submit();
    check((await feedback()).includes('3/4') && (await feedback()).includes('smaller audience'),'Practice explanation');
    await fit();
    await draft.fill('Just the opening lines, right?');
    check(!await feedback(),'Stale draft');
    await submit();check((await feedback()).includes('3/4'),'Writing remains unscored');
    await t.locator('#listen-retry').press('Enter');
    check(await draft.inputValue()==='Just the opening lines, right?' && !await t.locator('#listen-study input:checked').count(),'Keep practice draft on retry');
    await fill([1,0,2,1]);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('4/4'),'Practice revision');
    await save('practice');
    await go('Check listening and boundaries',4);
    await fill([0,2,0,0,2]);
    await t.fill('#listen-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='No photos. I can help for five minutes. Would that work for the posters?';
    await t.fill('#listen-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('consent to a photograph'),'Photo boundary');
    await fit();
    await t.click('#listen-retry');
    check(!await feedback() && await t.locator('#listen-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#listen-study textarea')===note,'Keep fictional reply');
    await fill([0,2,1,0,2]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.fill('#listen-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the family film',1);
  }
  return 'EV104-M1 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyListening(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
