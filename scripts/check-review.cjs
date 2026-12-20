async function verifyReview(t){
 const q=s=>t.locator('#member '+s);
 const receipt='11111111-2222-4333-8444-555555555555';
 const history=[],sent=[];
 let role='marker',actions=['mark'];
 const evidence={answers:['1','8','6','0.0499'],reason:'Worked example on the loaded divider.'};
 await t.route('https://*.supabase.co/**',async r=>{
   const url=new URL(r.request().url());let json={status:'empty'};
   if(url.pathname==='/auth/v1/verify')json={access_token:'local-fixture',expires_in:900};
   if(url.pathname.endsWith('/hephzibah-university-review')){
     const data=r.request().postDataJSON();
     if(data.receipt!==receipt)throw Error('wrong receipt');
     if(data.operation==='read')json={status:'ok',role,actions,evidence,history:role==='learner'?history.filter(x=>['approve','appeal','resolve'].includes(x.event)):history,attempt:1,revision:history.length};
     else{
       sent.push(data);
       history.push({event:data.operation,criteria:data.operation==='approve'?history.at(-1).criteria:(data.marks||null),feedback:data.message||history.at(-1).feedback,recordedAt:'2026-01-01T10:00:00Z'});
       json={status:'recorded',revision:history.length};
     }
   }
   await r.fulfill({status:200,json,headers:{'access-control-allow-origin':'*'}});
 });
 await t.evaluate(()=>location.hash='#/dashboard');
 await t.locator('#app [data-member]').first().click();
 await q('#address').fill('test@example.invalid');await q('#send').click();
 await q('#otp').fill('123456');await q('#otp').press('Enter');
 await q('#find-review').click();await q('#receipt-id').fill(receipt);
 async function enter(){
   await q('#receipt-id').press('Enter');await q('#review-label').waitFor();
   if(!((await q('#review-label').innerText()).includes(role)))throw Error('role');
   await q('summary').first().click();
   for(const width of [320,1440]){
     await t.setViewportSize({width,height:800});
     if(await t.locator('#member').evaluate(el=>el.scrollWidth>el.clientWidth+2))throw Error('overflow '+role);
   }
 }
 async function decide(action){
   const b=action==='return'?q('#review-choices button').first():q('#review-choices button').last();
   t.once('dialog',d=>d.accept());await b.click();await q('#receipt-id').waitFor();
   const payload=sent.at(-1);
   if(payload.operation!==action||payload.prior!==history.length-1)throw Error('action');
   return payload;
 }
 await enter();
 await q('#review-choices button').click();
 if(sent.length)throw Error('empty scores');
 for(const [i,el] of (await q('#review-choices select').all()).entries())await el.selectOption(i===4?'0':'1');
 await q('textarea').fill('Check the interval.');
 t.once('dialog',d=>d.dismiss());await q('#review-choices button').click();
 if(sent.length)throw Error('cancel');
 if((await decide('mark')).marks!=='11110')throw Error('score');
 role='moderator';actions=['return','approve'];await enter();
 await q('textarea').fill('Review the arithmetic.');
 await decide('return');
 role='marker';actions=['mark'];await enter();
 for(const [i,el] of (await q('#review-choices select').all()).entries())await el.selectOption(i===4?'0':'1');
 await q('textarea').fill('The reference is right. Explain both endpoints.');
 await decide('mark');
 role='moderator';actions=['return','approve'];await enter();
 if((await decide('approve')).marks!==undefined)throw Error('moderator changed marks');

 role='learner';actions=['appeal'];await enter();
 if(!(await q('#review-log').innerText()).includes('4 of 5'))throw Error('released');
 await q('textarea').fill('Please reconsider the fifth step.');
 t.once('dialog',d=>d.dismiss());await q('#other-review').click();
 if(!await q('textarea').inputValue())throw Error('lost edits');
 
 await decide('appeal');
 role='appeal reviewer';actions=['resolve'];await enter();
 for(const el of await q('#review-choices select').all())await el.selectOption('1');
 await q('textarea').fill('The interval supports the conclusion.');
 await decide('resolve');
 role='learner';actions=[];await enter();
 if(!((await q('#review-log').innerText()).includes('5 of 5'))||await q('#review-choices button').count())throw Error('appeal result');
 await t.keyboard.press('Escape');await t.waitForFunction(()=>!document.querySelector('#member section').textContent);
 await t.unroute('https://*.supabase.co/**');
 return 'Simulated four roles, confirmation, scoring, moderation, appeal, cleanup and two widths passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyReview(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
