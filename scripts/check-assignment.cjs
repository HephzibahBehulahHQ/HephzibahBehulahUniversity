async function verifyAssignment(t){
 const q=s=>t.locator(s);
 const assert=(ok,key)=>{if(!ok)throw Error(key)};
 const file=(bytes)=>({name:'case.json',mimeType:'application/json',buffer:bytes});
 const bytes=async d=>{const chunks=[];for await(const chunk of await d.createReadStream())chunks.push(chunk);return Buffer.concat(chunks)};
 let submits=0,latest={status:'empty'},enrolled=false;
 await t.route('https://*.supabase.co/**',async r=>{
   const url=new URL(r.request().url());
   let status=200,json={status:'empty'};
   if(url.pathname==='/auth/v1/verify')json={access_token:'synthetic-local-only',expires_in:900};
   if(url.pathname.endsWith('/hephzibah-university-receipt')){
     const data=r.request().postDataJSON();
     if(!enrolled){status=403;json={status:'inactive'}}
     else if(data.action==='latest')json=latest;
     else{
       submits++;
       latest=json={status:'ok',receipt:'synthetic-receipt',activity:'EE101-load-v1',submittedAt:'2026-01-02T00:00:00Z',attempt:data.attempt,evidence:data.evidence};
     }
   }
   await r.fulfill({status,json,headers:{'access-control-allow-origin':'*'}});
 });
 await t.evaluate(()=>location.hash='#/course/EE101');
 await q('[href="#/assignment/EE101"]').first().click();
 await q('#load-case').waitFor();
 for(const width of [320,1440]){
   await t.setViewportSize({width,height:800});
   assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'layout '+width);
 }
 for(const [i,v] of ['1','8','6','0,0499'].entries())await q('#load-'+i).fill(v);
 await q('#load-reason').fill('Synthetic example with a 6 V prediction.');
 const d=t.waitForEvent('download');await q('#load-case button[type=submit]').click();
 const saved=await bytes(await d);
 assert(JSON.parse(saved).evidence.answers[3]==='0.0499','decimal');
 await t.reload();
 await q('#load-case [type=file]').setInputFiles(file(saved));
 await t.waitForFunction(()=>document.querySelector('#load-0').value==='1');
 await q('#load-case [type=file]').setInputFiles(file(Buffer.from('{}')));
 await t.waitForFunction(()=>document.querySelector('#load-case output').textContent.includes('valid EE101'));
 assert(await q('#load-2').inputValue()==='6','preserved');
 await q('#app [data-member]').first().click();
 await q('#member #address').fill('test@example.invalid');await q('#member #send').click();
 await q('#member #otp').fill('123456');await q('#member #otp').press('Enter');
 await q('#member #receipts').click();
 await t.waitForFunction(()=>document.querySelector('#member output').textContent.includes('enrolment'));
 assert(!await q('#case-file').count(),'enrolment');
 enrolled=true;await q('#receipts').click();await q('#case-file').setInputFiles(file(saved));
 const submit=q('#case-review button');await submit.waitFor();
 t.once('dialog',d=>d.dismiss());await submit.click();assert(submits===0,'cancel');
 t.once('dialog',d=>d.accept());await submit.click();await q('#get-receipt').waitFor();
 const receipt=t.waitForEvent('download');await q('#get-receipt').click();
 const copy=JSON.parse((await bytes(await receipt)).toString());
 assert(submits===1&&copy.attempt===1&&copy.receipt==='synthetic-receipt'&&copy.evidence.answers[3]==='0.0499','receipt');
 await t.keyboard.press('Escape');await t.waitForFunction(()=>!document.querySelector('#member section').textContent);
 await t.unroute('https://*.supabase.co/**');
 return 'Assignment draft, reopen, file rejection, two widths and simulated eligibility, cancel, receipt, close passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyAssignment(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
