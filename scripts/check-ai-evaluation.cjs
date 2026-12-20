async function verifyAI(t){
 const check=(v,m)=>{if(!v)throw Error(m)};
 const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
 const go=async name=>{await t.getByRole('link',{name,exact:true}).click();await fit()};
 const pick=async (name,k)=>t.locator('input[name="'+name+'"]').nth(k).check();
 const save=async (selector,name,terms=[])=>{
 const [download]=await Promise.all([t.waitForEvent('download'),t.locator(selector).click()]);
 check(download.suggestedFilename()==='AI103-M4-'+name+'.txt'&&!await download.failure(),'download '+name);
 if(terms.length){
   const chunks=[];
   for await(const chunk of await download.createReadStream())chunks.push(chunk);
   const record=Buffer.concat(chunks).toString('utf8');
   check(terms.every(x=>record.includes(x)),'record '+name);
 }
 };
 for(const width of [320,1440]){
 await t.setViewportSize({width,height:900});
 await t.evaluate(()=>location.hash='/course/AI103');
 await go('Start module 4 →');
 await t.locator('article video').first().waitFor({state:'attached'});
 await go('Read the four-day case →');
 const label=t.locator('.ai-day summary').nth(2);
 await label.press('Enter');check(await t.locator('.ai-day p').nth(2).isVisible(),'keyboard');
 await go('Try six new days →');
 await t.locator('#calls button').click();
 check(!await t.innerText('#noon'),'empty form');
 for(let i=0;i<6;i++)await pick('d'+i,[1,0,1,0,0,1][i]);
 await t.locator('#calls button').click();
 const body=await t.innerText('#noon');
 check(body.includes('4/6 (66.7%) · Correct sellouts 2 · Correct leftovers 2 · False alarms 1 · Misses 1')&&body.includes('3/6 (50%)'),'scoring');
 await fit();
 for(const [k,score] of [[0,'3/6'],[20,'3/6'],[13,'3/6'],[12,'4/6']]){
 await t.selectOption('#noon select',String(k));const result=await t.innerText('#explore');
 check(result.includes(score)&&(k!==13||result.endsWith('— 1.')),'cutoff '+k);
 }
 const first='First calls on this page · 08:00';
 check(body.includes(first)&&!body.includes('Practice after reveal'),'first reveal only');
 await save('#noon button','practice',[first,'4/6 (66.7%)','Day 3 · Sold out','Day 4 · Rolls left']);
 await pick('d2',0);check(!await t.innerText('#noon'),'stale lab');
 await pick('d3',1);await t.locator('#calls button').press('Enter');
 const retry=await t.innerText('#noon');
 const terms=[first,'Day 3 · Sold out','Day 4 · Rolls left','4/6 (66.7%)','Practice after reveal · Attempt 2','6/6 (100%)','Days changed since the first calls — 3, 4.','perfect retry'];
 check(terms.every(x=>retry.includes(x)),'known outcomes');await fit();
 await save('#noon button','practice',terms);
 await pick('d2',1);await pick('d3',0);await t.click('#calls button');
 const restored=await t.innerText('#noon');
 check(restored.includes('Practice after reveal · Attempt 3')&&restored.includes('Days changed since the first calls — none.'),'restored calls still practice');
 await go('Take the assessment →');
 for(let i=0;i<5;i++)await pick('q'+i,[0,2,0,1,2][i]);
 await t.fill('#ai-test textarea','   ');await t.click('#ai-test button');check(!await t.innerText('#ai-feedback'),'blank evidence');
 await t.fill('#ai-test textarea','08:00 orders, no future totals. Fresh days.');await t.click('#ai-test button');
 check((await t.innerText('#ai-feedback')).includes('4/5'),'score');await fit();
 await pick('q0',1);check(!await t.innerText('#ai-feedback'),'stale score');await t.click('#ai-test button');
 check((await t.innerText('#ai-feedback')).includes('5/5'),'retry');await save('#ai-feedback button','answers');
 await go('Revisit the film →');
 await t.evaluate(()=>location.hash='/library');
 await t.locator('a[href="https://www.youtube.com/@HephzibahBehulahUniversityHQ"]').first().waitFor({state:'attached'});
 }
 return 'AI103 · two widths, four lessons, keyboard, validation, scores, cutoffs, retries, downloads and HBU link passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyAI(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
