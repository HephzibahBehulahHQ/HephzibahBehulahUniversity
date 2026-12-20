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
 // Independent sets of preorder counts by observed outcome in the six-day case.
 const leftovers=[8,15,9],sellouts=[12,11,16];
 const feedback=t.locator('#ai-loss-feedback');
 const weights=t.locator('input[name="ai-loss"]');
 await weights.first().focus();
 for(const weight of [1,2,3]){
  if(weight!==1)await t.keyboard.press('ArrowRight');
  check(await weights.nth(weight-1).isChecked(),'keyboard weight '+weight);
  const fixed='Fixed rule · 1 × '+weight+' + 1 × 1 = '+(weight+1);
  const baseline='Baseline · 0 × '+weight+' + 3 × 1 = 3';
  const verdict=['fixed rule costs less','rules tie on cost','baseline costs less despite lower accuracy'][weight-1];
  for(let k=0;k<=20;k++){
   await t.selectOption('#noon select',String(k));
   const alarms=leftovers.filter(n=>n>=k).length,misses=sellouts.filter(n=>n<k).length;
   const explored='Explored cutoff '+k+' · '+alarms+' × '+weight+' + '+misses+' × 1 = '+(alarms*weight+misses);
   const comparison=await feedback.innerText();
   check([fixed,baseline,verdict,explored].every(term=>comparison.includes(term)),'cost comparison '+weight+'/'+k);
  }
  await weights.nth(weight-1).focus();
 }
 await t.selectOption('#noon select','13');
 await t.locator('#noon details summary').press('Enter');
 check((await t.innerText('#noon details')).includes('later untouched period'),'selection bias explanation');
 await fit();
 const first='First calls on this page · 08:00';
 check(body.includes(first)&&!body.includes('Practice after reveal'),'first reveal only');
 await save('#noon button','practice',[first,'4/6 (66.7%)','Day 3 · Sold out','Day 4 · Rolls left','False alarm weight 3','baseline costs less despite lower accuracy','Explored cutoff 13 · 1 × 3 + 2 × 1 = 5','validation data']);
 await pick('d2',0);check(!await t.innerText('#noon'),'stale lab');
 await pick('d3',1);await t.locator('#calls button').press('Enter');
 const retry=await t.innerText('#noon');
 check(retry.includes('False alarm weight 1')&&retry.includes('Explored cutoff 12'),'new comparison defaults');
 const terms=[first,'Day 3 · Sold out','Day 4 · Rolls left','4/6 (66.7%)','Practice after reveal · Attempt 2','6/6 (100%)','Days changed since the first calls — 3, 4.','perfect retry'];
 check(terms.every(x=>retry.includes(x)),'known outcomes');await fit();
 await save('#noon button','practice',terms);
 await pick('d2',1);await pick('d3',0);await t.click('#calls button');
 const restored=await t.innerText('#noon');
 check(restored.includes('Practice after reveal · Attempt 3')&&restored.includes('Days changed since the first calls — none.'),'restored calls still practice');
 await go('Take the assessment →');
 for(let i=0;i<5;i++)await pick('q'+i,[0,2,0,0,0][i]);
 await t.fill('#ai-test textarea','Working draft');await t.click('#ai-test button');
 check(!await t.innerText('#ai-feedback')&&(await t.innerText('#ai-test')).includes('6 of 60 fictional mornings'),'require transfer answers');
 await pick('q5',0);await pick('q6',1);
 await t.fill('#ai-test textarea','   ');await t.click('#ai-test button');check(!await t.innerText('#ai-feedback'),'blank evidence');
 const decision='Use paid orders visible by 08:00. Noon sales reveal the outcome. On ten bakery mornings the cutoff costs 10 and the baseline 8. Compare a frozen rule on later unseen mornings. Ten mornings may not reflect seasonal demand. Sellouts 4 warned and 2 missed. Leftovers 18 warned and 36 unflagged. Recheck error rates and staffing costs.';
 await t.fill('#ai-test textarea',decision);await t.click('#ai-test button');
 const review=await t.innerText('#ai-feedback');
 const hits=6*2/3,alarms=(60-6)/3,correctLeft=54-alarms;
 const precision=hits+'/'+(hits+alarms)+' ('+(100*hits/(hits+alarms)).toFixed(1)+'%)';
 const evidence=[precision,'Recall divides 4 by all 6',alarms+' trigger false alarms',correctLeft+' are correctly', 'Fixed rule '+(hits+correctLeft)+'/60, baseline 54/60','fresh consecutive mornings','2 × 4 + 1 × 2 = 10 units','4 × 2 = 8 units','3 units per false alarm','validation data','loss per morning','new test period'];
 check(review.includes('2/7')&&evidence.every(x=>review.includes(x)),'cost and selection feedback');await fit();
 await save('#ai-feedback button','answers',['Self-check 2/7','Correct answer — The baseline','Correct answer — Freeze the cutoff',...evidence]);
 for(const [index,answer,points] of [[3,1,3],[4,2,4],[0,1,5],[5,2,6],[6,0,7]]){
  await pick('q'+index,answer);
  check(!await t.innerText('#ai-feedback'),'stale score');
  await t.locator('#ai-test button').press('Enter');
  check((await t.innerText('#ai-feedback')).includes(points+'/7'),'retry '+index);
 }
 await fit();
 await save('#ai-feedback button','answers',['Self-check 7/7','No credit','6 of 60 fictional mornings','Make a table','Unscored decision note',decision,...evidence]);
 await t.fill('#ai-test textarea',decision+' Revised.');
 check(!await t.innerText('#ai-feedback'),'stale record after note change');
 await go('Revisit the film →');
 await t.evaluate(()=>location.hash='/library');
 await t.locator('a[href="https://www.youtube.com/@HephzibahBehulahUniversityHQ"]').first().waitFor({state:'attached'});
 }
 return 'AI103 · two widths, four lessons, keyboard, validation, scores, 63 cost comparisons per width, ten-day costs, 60-morning precision, recall and accuracy, retries, downloads and HBU link passed';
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
