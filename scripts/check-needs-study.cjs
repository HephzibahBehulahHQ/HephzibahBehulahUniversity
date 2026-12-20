async function verifyNeedsStudy(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #evn-arrivals fieldset, #evn-study fieldset, #evn-feedback, #evn-arrival-review')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/EV104/EV104-M2-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#evn-study input[name="evn-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#evn-study button').click();
  const feedback = async () => t.innerText('#evn-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#evn-save')]);
    check(download.suggestedFilename()==='EV104-M2-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('Community Tool Box') && content.includes('No credit') &&
      content.includes('EV104-M2-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    if(name==='practice') check(!content.includes('Worked comparison'),'No assessment evidence in practice');
    if(name==='assessment') check(['Compare two fictional Tuesdays','three of six reading seats','Worked comparison','One reader would wait','the same count as before'].every(x=>content.includes(x)), 'Transfer evidence');
    if(name==='assessment') check(content.includes('Eight of twelve replies requested quiet. Four places leave a gap of four if all eight come.') && content.includes('Unscored service proposal'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EV104');
    await go('Start the needs study',1);
    await t.locator('#evn-open').waitFor({state:'attached'});
    check(await t.locator('#evn-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#evn-open summary').press('Enter');
    check((await t.innerText('#evn-open details[open]')).includes('8 of 12'),'Opening reveal');
    const setWave=(i,n)=>t.selectOption('#evn-arrivals [name=wave'+i+']',String(n));
    const predict=()=>t.locator('#evn-arrivals button').press('Enter');
    const review=()=>t.innerText('#evn-arrival-review');
    await predict();check(!await review(),'No blank predictions');
    for(const [i,n] of [4,4,2,2].entries())await setWave(i,n);
    await t.locator('#evn-arrivals input').first().check();await predict();
    check((await review()).includes('Review. Each group')&&(await review()).includes('two people lose rehearsal access'),'Timing and displacement');
    await setWave(1,0);check(!await review(),'Clear stale comparison');
    await t.locator('#evn-arrivals input').nth(1).check();await predict();
    check((await review()).includes('Attempt 2')&&!(await review()).includes('Review.')&&(await review()).includes('Supported.'),'Retry and zero');
    await fit();
    const [file]=await Promise.all([t.waitForEvent('download'),t.click('#evn-arrival-review button')]);
    check(file.suggestedFilename()==='EV104-M2-arrivals.txt'&&!await file.failure(),'Comparison file');
    const parts=[];
    for await(const part of await file.createReadStream())parts.push(part);
    const comparison=Buffer.concat(parts).toString('utf8');
    check(['EV104-M2-L1','Attempt 2','Your prediction · 0','two people lose rehearsal access','No credit'].every(v=>comparison.includes(v)),'Comparison content');
    const bridge=t.getByRole('navigation',{name:'Continue the needs study'});
    const prompt=['Seven readers arrive together','Six quiet seats are free','rehearsal access at the same time','name one assumption'];
    const screen=await review();
    check(prompt.every(x=>screen.includes(x)&&comparison.includes(x))&&comparison.includes('EV104-M2-L4')&&screen.includes('do not carry over automatically'),'Transfer and privacy');
    check(await bridge.getByRole('link',{name:/Continue to Lesson 2/}).getAttribute('href')==='#/lesson/EV104/EV104-M2-L2','Direct worked case');
    await bridge.getByRole('link',{name:/Jump to Lesson 4/}).press('Enter');
    await t.locator('#evn-study textarea').waitFor();
    check((await t.innerText('#evn-study')).includes('Seven readers arrive together')&&await t.inputValue('#evn-study textarea')==='','New proposal');
    await fit();
    await t.getByRole('navigation',{name:'Resume the needs study'}).getByRole('link',{name:/Return to Lesson 2/}).press('Enter');
    await t.locator('#evn-case').waitFor();
    check(t.url().endsWith('#/lesson/EV104/EV104-M2-L2'),'Return route');
    const summary=t.locator('#evn-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#evn-case details[open]').innerText()).includes('six seats'),'Keyboard reveal');
    await fit();
    await go('Sort the service claims',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([1,1,2,1,2,0]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Capacity tells'),'Practice explanation');
    await fit();
    await pick(1,0);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the needs assessment',4);
    check((await t.innerText('#evn-study')).includes('six approved seats are free'),'Distinguish free seats');
    check((await t.innerText('#evn-comparison')).includes('three of six reading seats')&&!await t.locator('#evn-worked-access').count(),'Scenario before solution');
    await fill([2,1,1,2,1]);
    await t.fill('#evn-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='Eight of twelve replies requested quiet. Four places leave a gap of four if all eight come.';
    await t.fill('#evn-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('Respondents may'),'Assessment explanation');
    await fit();
    await t.locator('#evn-worked-access summary').press('Enter');
    const explanation=await t.innerText('#evn-worked-access');
    check(['Three of the five new readers wait','Two readers wait','Two rehearsal requests','One reader would wait','the same count as before','Matching the clock time'].every(x=>explanation.includes(x)),'Paired results and limits');
    await fit();
    await t.click('#evn-retry');
    check(!await feedback() && await t.locator('#evn-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#evn-study textarea')===note,'Keep service proposal');
    await fill([2,1,0,2,1]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    check(!await t.locator('#evn-worked-access').evaluate(d=>d.open),'Reset worked comparison');
    await save('assessment');
    await t.fill('#evn-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the study hall',1);
  }
  return 'EV104-M2 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyNeedsStudy(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
