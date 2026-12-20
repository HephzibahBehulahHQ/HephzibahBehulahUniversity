async function verifyTRIndicators(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #trd-study fieldset, #trd-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/TR101/TR101-M4-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#trd-study input[name="trd-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#trd-study button').click();
  const feedback = async () => t.innerText('#trd-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#trd-save')]);
    check(download.suggestedFilename()==='TR101-M4-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('US Bureau of Labor Statistics · CPS definitions') && content.includes('No credit') &&
      content.includes('TR101-M4-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'7/7':'6/6'), 'Record metadata');
    check(content.includes('Attempt 2') && content.includes('Previous score '+(name==='assessment'?'4/7':'5/6')), 'Attempt record');
    if(name==='assessment') check(['31 May 2026','2 June 2026','Higher receipts alone','Model revision','$196.36','What if the May index'].every(x=>content.includes(x)),'Portfolio record');
    if(name==='assessment') check(content.includes('Worked answer') && content.includes('April unemployment was 10% and May was 4%. The employment share stayed at 72%.') && content.includes('Unscored market brief'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/TR101');
    await go('Start the market report',1);
    await t.locator('#trd-open').waitFor({state:'attached'});
    check(await t.locator('#trd-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#trd-open summary').press('Enter');
    check((await t.innerText('#trd-open details[open]')).includes('80 people'),'Opening reveal');
    await go('Audit the headline',2);
    const summary=t.locator('#trd-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#trd-case details[open]').innerText()).includes('4.00%'),'Keyboard reveal');
    await t.selectOption('#trd-input','18');
    check((await t.innerText('#trd-result')).includes('20.00%. Participation 90%'),'Changed assumption');
    await fit();
    await go('Check the indicators',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([1,1,2,1,0,2]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('The labour force'),'Practice explanation');
    await fit();
    await pick(1,0);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the indicators assessment',4);
    const stallText=await t.innerText('#trd-study');
    check(stallText.includes('31 May 2026') && stallText.includes('2 June 2026') && !stallText.includes('$196.36'),'Dated records without solution');
    await fill([2,0,2,2,0]);
    await t.fill('#trd-study textarea','Check both records.');
    await submit();
    check(!await feedback(),'Require both transfer choices');
    await pick(5,2);
    await pick(6,1);
    await t.fill('#trd-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='April unemployment was 10% and May was 4%. The employment share stayed at 72%. Higher receipts alone cannot establish demand growth.';
    await t.fill('#trd-study textarea',note);
    await submit();
    check((await feedback()).includes('4/7') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('Both totals'),'Assessment explanation');
    await fit();
    const review=await feedback();
    const revised=90*2.4*100/110;
    check(review.includes('$216 × 100 ÷ 108 = $200') && review.includes('unchanged downward-sloping demand curve') &&
      review.includes('$'+revised.toFixed(2)) && review.includes(((1-revised/200)*100).toFixed(2)+'%'),'Transfer explanations and sensitivity');
    await t.click('#trd-retry');
    check(!await feedback() && await t.locator('#trd-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#trd-study textarea')===note,'Keep market brief');
    await fill([2,0,1,2,0,1,0]);
    await submit();
    check((await feedback()).includes('7/7') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.fill('#trd-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the report',1);
  }
  return 'TR101-M4 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyTRIndicators(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
