async function verifyNeighbour(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #ev-study fieldset, #ev-feedback, #ev-compare fieldset, #ev-editions')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/EV101/EV101-M3-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#ev-study input[name="ev-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#ev-study button').click();
  const feedback = async () => t.innerText('#ev-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#ev-save')]);
    check(download.suggestedFilename()==='EV101-M3-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('World English Bible Classic') && content.includes('No credit') &&
      content.includes('EV101-M3-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'6/6':'5/5'), 'Record metadata');
    if(name==='practice') check(!content.includes('One possible reading'),'Keep assessment separate');
    if(name==='assessment') check(['https://ebible.org/eng-web/LUK10.htm','“Do this”','“Go and do likewise”','alternative interpretation','One possible reading','verses 27–28'].every(term=>content.includes(term)),'Frame evidence');
    if(name==='assessment') check(content.includes('Bandages in 34, payment in 35.') && content.includes('Unscored reading note'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EV101');
    await go('Start module 3',1);
    await t.locator('article video').first().waitFor({state:'attached'});
    check((await t.innerText('article')).includes('Whose question is it?'), 'Film companion');
    const frame=t.locator('#ev-frame');
    check((await frame.innerText()).includes('“Do this” in verse 28')&&(await frame.innerText()).includes('“Go and do likewise” in verse 37'),'WEB Classic wording');
    check(!await frame.locator('details[open]').count(),'Question before model');
    await frame.locator('summary').press('Enter');
    check((await frame.innerText()).includes('Jesus addresses the lawyer both times')&&(await frame.innerText()).includes('verses 36–37'),'Reading with evidence');
    await fit();
    const lab=t.locator('#ev-editions');
    const studio=lab.locator('details');
    const response=t.locator('#ev-compare-feedback');
    const form=t.locator('#ev-compare');
    const note1='World English Bible Classic Luke 10:37 gives direct speech. The lesson paraphrase reports what Jesus tells the lawyer.';
    const note2='A direct instruction may sound immediate. I cannot infer how every listener responded.';
    const verifyLink=async (link,url)=>check(await link.getAttribute('href')===url&&await link.getAttribute('target')==='_blank'&&(await link.getAttribute('rel')).includes('noopener'),'Separate tab '+url);
    await verifyLink(lab.locator('a').first(),'https://ebible.org/eng-web/LUK10.htm');
    check(!await studio.evaluate(e=>e.open)&& (await lab.innerText()).includes('Return to this University tab'),'Independent reading route');
    const compare=()=>form.locator('button').press('Enter');
    await form.locator('[value=edition]').check();
    await form.locator('[name=detail]').fill('   ');
    await form.locator('[name=reading]').fill(note2);
    await compare();
    check(!await response.innerText(),'Reject blank observation');
    await form.locator('[name=detail]').fill(note1);
    await compare();
    check((await response.innerText()).includes('Review. Retelling'),'Attribution feedback');
    await form.locator('[value=retelling]').check();
    check(!await response.innerText(),'Clear stale comparison');
    await compare();
    check((await response.innerText()).includes('Correct.')&&await response.locator('p').evaluate(e=>e===document.activeElement),'Revised attribution');
    const [download]=await Promise.all([t.waitForEvent('download'),response.locator('button').click()]);
    const parts=[];
    for await(const part of await download.createReadStream())parts.push(part);
    const record=Buffer.concat(parts).toString('utf8');
    check(download.suggestedFilename()==='EV101-M3-comparison.txt'&&['EV101-M3-L1','No credit','unverified',note1,note2].every(x=>record.includes(x))&&!record.includes('American Standard Version'),'Independent comparison evidence');
    await form.locator('[name=reading]').fill(note2+' Revised.');
    check(!await response.innerText(),'Stale download');
    await studio.locator('summary').press('Enter');
    await verifyLink(studio.locator('a'),'https://adigunbible.hephzibahbehulah.com/');
    const advice=await studio.innerText();
    check(['four-minute trial','American Standard Version 1901','falls back','use the open route'].every(x=>advice.includes(x)),'Access and attribution limits');
    await fit();
    await go('Trace the four scenes',2);
    const summary=t.locator('#ev-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#ev-case details[open]').innerText()).includes('two denarii'),'Keyboard reveal');
    await fit();
    await go('Sort the claims',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([0,0,1,2,1]);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('no timetable'),'Practice explanation');
    await fit();
    await pick(1,2);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('5/5'),'Practice revision');
    await save('practice');
    await go('Test your close reading',4);
    await fill([1,0,1,1,2]);
    await t.fill('#ev-study textarea','Draft');
    await submit();
    check(!await feedback(),'Require the comparison');
    await pick(5,2);
    await t.fill('#ev-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='Bandages in 34, payment in 35. The question changes from identity to action. Verse 37 illustrates the love in 27–28. A change of focus need not cancel that instruction.';
    await t.fill('#ev-study textarea',note);
    await submit();
    check((await feedback()).includes('4/6') && (await feedback()).includes('Oil and bandages'),'Road versus later care');
    await fit();
    check((await feedback()).includes('need not imply cancellation'),'Assess competing readings');
    await t.locator('#ev-revise summary').press('Enter');
    check((await t.innerText('#ev-revise')).includes('The bandaging in verse 34'),'Worked comparison');
    await fit();
    await t.click('#ev-retry');
    check(!await feedback() && await t.locator('#ev-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#ev-study textarea')===note,'Keep reading note');
    await fill([1,0,2,1,2,1]);
    await submit();
    check((await feedback()).includes('6/6') && (await feedback()).includes('unscored') && !await t.locator('#ev-revise[open]').count(),'Assessment retry');
    await save('assessment');
    await t.fill('#ev-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the parable',1);
  }
  return 'EV101-M3 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyNeighbour(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
