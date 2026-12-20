async function verifyPublicClaims(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO105-M4 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO105/PO105-M4-L'+i);
    check(t.url().endsWith('#/lesson/PO105/PO105-M4-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="pclaim-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO105-M4-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
    return body;
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO105');
    await go('Start module 4',1);
    check((await t.innerText('article.lesson')).includes('UK Office for Statistics Regulation, Regulatory guidance on intelligent transparency, September 2023 edition, PDF'),'source');
    check(await t.locator('article a[href*="osr.statisticsauthority.gov.uk"]').first().getAttribute('href')==='https://osr.statisticsauthority.gov.uk/wp-content/uploads/sites/3/2022/02/regulatory_guidance_intelligent_transparency_updated_Sept_2023.pdf','primary source');
    await t.locator('#pclaim-scope summary').press('Enter');
    check(await t.locator('#pclaim-scope p').isVisible(),'source reveal');
    const notebook = t.locator('#pclaim-notebook');
    const download = notebook.getByRole('button',{name:'Download notebook (.txt)'});
    const status = notebook.getByRole('status');
    const field = key=>notebook.locator('#pclaim-note-'+key);
    check(await notebook.locator('textarea').count()===5&&await download.isDisabled(),'empty notebook');
    await field('headline').fill('   ');
    check(await download.isDisabled(),'whitespace notebook');
    await field('headline').fill('Preliminary draft');
    await record('#pclaim-notebook','L1-notebook',['PO105-M4-L1','Preliminary draft','[Not entered]']);
    check((await status.innerText()).includes('Download requested'),'download status');
    const entries = {
      headline:'More timely replies, smaller share <draft> & review',
      quantities:'36/60 = 60%\n45/90 = 50% · down 10 percentage points',
      dates:'May 2026 baseline → June 2026',
      source:'Ledger B v1 · Bulletin A · two working days',
      cause:'The rota’s effect is unknown. Compare similar offices.'
    };
    for(const [key,value] of Object.entries(entries)){
      check(await field(key).evaluate(el=>el.labels.length===1&&!!document.getElementById(el.getAttribute('aria-describedby'))),'label '+key);
      await field(key).fill(value);
    }
    check((await status.innerText()).includes('5 of 5'),'updated notebook');
    const body = await record('#pclaim-notebook','L1-notebook',['PO105-M4-L1','Causal caveat','Ledger B, version 1','osr.statisticsauthority.gov.uk',...Object.values(entries)]);
    check(!body.includes('Preliminary draft')&&!body.includes('[Not entered]'),'stale notebook');
    check(await field('headline').inputValue()===entries.headline,'keep notes after download');
    const editor=t.locator('#pclaim-decision');
    const count=editor.locator('[name="count"]'),share=editor.locator('[name="share"]');
    const message=editor.getByRole('status');
    async function decide(expected) {
      await editor.getByRole('button').press('Enter');
      check((await message.innerText()).includes(expected),'decision feedback '+expected);
    }
    check(await editor.evaluate(form=>form.elements.count.getBoundingClientRect().left===form.elements.share.getBoundingClientRect().left),'aligned fields');
    await decide('Enter the count change');
    await count.fill('9');
    await decide('May’s 36');
    await count.fill('25.05');
    await decide('May’s 36');
    await count.fill('+25%');
    await share.fill('−10%');
    await decide('Leave off the % sign');
    for (const value of ['10','-16.7','−10.05']) {
      await share.fill(value);
      await decide('A fall needs a minus');
    }
    await share.fill('-10');
    await decide('Choose whether');
    await pick('print',0);
    await decide('belongs to the count');
    await pick('print',1);
    check(!await message.innerText(),'decision choice clears feedback');
    await decide('−10 percentage points');
    await count.fill('24.95');
    check(!await message.innerText(),'decision input clears feedback');
    await share.fill('−9,95 pp');
    await decide('Revise the claim');
    await count.fill('25');
    await share.fill('−10');
    await decide('without the new rota');
    const resultText=await message.innerText();
    for(const text of ['(45 − 36) ÷ 36 × 100 = 25%','36 ÷ 60 = 60%','45 ÷ 90 = 50%','50% − 60% = −10 percentage points']){
      check(resultText.includes(text),'film arithmetic '+text);
    }
    check(await record('#pclaim-notebook','L1-notebook',Object.values(entries))===body,'identical notebook after practice');
    await fit();
    await go('Recalculate the bulletin',2);
    check(await editor.count()===0,'decision lesson scope');
    check(await notebook.count()===0,'notebook lesson scope');
    await t.locator('#pclaim-count summary').press('Enter');
    check(await t.locator('#pclaim-count p').isVisible(),'keyboard reveal');
    await go('Test six public statements',3);
    await t.click('#pclaim-lab button');
    check(!await t.innerText('#pclaim-results'),'empty lab');
    for (const [j,k] of [0,1,0,0,2,1].entries()) await pick('claim'+j,k);
    await t.click('#pclaim-lab button');
    const lab = await t.innerText('#pclaim-results');
    check(lab.includes('5/6 statements') && lab.includes('Answer — More evidence needed'),'wrong record');
    await pick('claim2',2);
    check(!await t.innerText('#pclaim-results'),'stale results');
    await t.click('#pclaim-lab button');
    await fit();
    await record('#pclaim-results','statements',['6/6 statements','Rowan Hall','Subtract the May count of 36 from the June count of 45.']);
    await go('Check your reasoning',4);
    const extension = t.locator('#pclaim-extension');
    check((await extension.innerText()).includes('Fifteen June rows'),'revised ledger');
    await extension.locator('summary').press('Enter');
    const reasoning = extension.locator('details p');
    check(await reasoning.isVisible() && (await reasoning.innerText()).includes('45 ÷ 75 = 60%'),'revised result');
    await fit();
    for (const [j,k] of [2,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#pclaim-quiz textarea','   ');
    await t.click('#pclaim-quiz button');
    check(!await t.innerText('#pclaim-feedback'),'blank evidence');
    const note = 'Rowan Hall Ledger B v1 · Timely count up 25%, share down 10 percentage points. The rota’s effect remains open.';
    await t.fill('#pclaim-quiz textarea',note);
    await t.click('#pclaim-quiz button');
    const result = await t.innerText('#pclaim-feedback');
    check(result.includes('4/5') && result.includes('Answer — The count of timely replies'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#pclaim-feedback'),'stale feedback');
    await t.click('#pclaim-quiz button');
    await fit();
    await record('#pclaim-feedback','answers',['5/5 choices','Unscored brief',note,'Fifteen June rows','https://osr.statisticsauthority.gov.uk/wp-content/uploads/sites/3/2022/02/regulatory_guidance_intelligent_transparency_updated_Sept_2023.pdf']);
    await t.fill('#pclaim-quiz textarea','Revised');
    check(!await t.innerText('#pclaim-feedback'),'stale brief');
    await go('Review the headline',1);
    check(await count.inputValue()===''&&await share.inputValue()===''&&!await message.innerText(),'fresh decision');
    check(await download.isDisabled()&&await field('headline').inputValue()==='','no retained notebook');
  }
  return 'PO105-M4 · four lessons, two widths, notebook drafts, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyPublicClaims};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyPublicClaims(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
