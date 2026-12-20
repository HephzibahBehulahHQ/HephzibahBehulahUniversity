'use strict';
// Supply a disposable campus page with service workers blocked. All member
// endpoints use synthetic responses. Close the isolated context after the test.
module.exports=async function verifyEditableAttempt(page){
  const assert=(ok,label)=>{if(!ok)throw Error('EE101 editable attempt · '+label)};
  const q=id=>page.locator('#member #'+id);
  const earlier='00000000-0000-4000-8000-000000000001';
  const latest='00000000-0000-4000-8000-000000000002';
  const activity='EE101-load-v1';
  const original={answers:['1.00','8','6.0','0.0499'],reason:'Initial calculation.\nCheck the 8 kΩ pair.'};
  const newer={answers:['1','8','6','0.0499'],reason:'Later attempt with revised reasoning.'};
  const calls=[],unexpected=[];
  const files=[];
  page.on('download',d=>files.push(d));
  await page.route('https://*.supabase.co/**',async route=>{
    const req=route.request(),path=new URL(req.url()).pathname;
    const reply=(json,status=200)=>route.fulfill({status,json,headers:{
      'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'}});
    if(req.method()==='OPTIONS')return reply({});
    const data=req.postDataJSON()||{};
    calls.push(path);
    if(path.endsWith('/otp')&&data.create_user===false)return reply({});
    if(path.endsWith('/verify'))return reply({access_token:'synthetic',expires_in:900});
    if(path.endsWith('/logout'))return reply({});
    if(path.endsWith('-practice')&&data.action==='read')return reply({status:'empty'});
    if(path.endsWith('-receipt')&&data.action==='latest')return reply({status:'ok',
      receipt:latest,activity,attempt:2,submittedAt:'2026-03-21T12:00:00Z',evidence:newer});
    if(path.endsWith('-review')&&data.operation==='read'){
      const id=data.receipt;
      const role=({1:'learner',2:'learner',3:'marker',4:'moderator',5:'appeal reviewer'})[id.slice(-1)];
      if(!role)return reply({status:'inactive'},403);
      return reply({status:'ok',role,revision:2,attempt:id===latest?2:1,
        evidence:{...(id===latest?newer:original),privateNote:'excluded'},
        actions:role==='learner'?['appeal']:[],
        history:[{event:'approve',criteria:'11110',feedback:'Private feedback',recordedAt:'2026-03-22T12:00:00Z'}]});
    }
    unexpected.push(path);return reply({},400);
  });
  const capture=async (action,name)=>{
    const [download]=await Promise.all([page.waitForEvent('download'),action()]);
    assert(download.suggestedFilename()===name,'filename');
    const parts=[];
    for await(const part of await download.createReadStream())parts.push(part);
    return {name,mimeType:'application/json',buffer:Buffer.concat(parts)};
  };
  await page.evaluate(()=>location.hash='/dashboard');
  await page.locator('#app [data-member]').first().click();
  await q('address').fill('reader@example.invalid');await q('send').click();
  await q('otp').fill('123456');await q('otp').press('Enter');
  await q('receipts').click();
  await page.getByRole('button',{name:'View feedback and appeals'}).click();
  assert((await q('review-label').innerText()).includes('Attempt 2'),'latest');
  const lookup=async id=>{
    await q('other-review').click();
    await q('receipt-id').fill(id);
    await q('receipt-id').press('Enter');
    await q('review-label').waitFor();
  };
  for(const digit of ['3','4','5']){
    await lookup(earlier.slice(0,-1)+digit);
    assert(await q('review-copy').count()===0,'staff control');
  }
  await lookup(earlier);
  assert((await q('review-label').innerText()).includes('Attempt 1'),'earlier');
  assert(!files.length,'automatic download');
  const appeal=page.locator('#member #review-choices textarea');
  await appeal.fill('Please review my interval.');
  const before=calls.length;
  const draft=await capture(()=>q('review-copy').press('Enter'),'EE101-load-v1-editable.json');
  const data=JSON.parse(draft.buffer.toString('utf8'));
  assert(JSON.stringify(data)===JSON.stringify({activity,evidence:original}),'only original inputs');
  assert(calls.length===before&&await appeal.inputValue()==='Please review my interval.','copy changed appeal or sent a request');
  assert((await q('review-copy-status').innerText()).includes('Nothing was submitted.'),'copy status');
  assert((await q('review-log').innerText()).includes('4 of 5'),'score unchanged');
  page.once('dialog',d=>d.dismiss());
  await page.keyboard.press('Escape');
  assert(await appeal.inputValue()==='Please review my interval.','unsaved appeal guard');
  await appeal.fill('');
  page.once('dialog',d=>d.accept());
  await page.keyboard.press('Escape');
  await page.waitForFunction(()=>!document.querySelector('#member').open&&!document.querySelector('#review-copy'));
  await page.evaluate(()=>location.hash='/course/EE101');
  await page.locator('[href="#/assignment/EE101"]').first().click();
  const [picker]=await Promise.all([page.waitForEvent('filechooser'),page.locator('#load-open').click()]);
  await picker.setFiles(draft);
  await page.waitForFunction(()=>document.querySelector('#load-0')?.value==='1.00');
  for(const [i,value] of original.answers.entries()){
    assert(await page.locator('#load-'+i).inputValue()===value,'reopened value '+i);
  }
  const reason=page.locator('#load-reason');
  assert(await reason.inputValue()===original.reason,'reopened working');
  await reason.fill('Revised on the device.');
  const revised=await capture(()=>page.locator('#load-case button[type=submit]').click(),activity+'.json');
  assert(JSON.parse(revised.buffer.toString()).evidence.reason==='Revised on the device.'&&
    JSON.parse(draft.buffer.toString()).evidence.reason===original.reason,'original and revision');
  assert(!unexpected.length&&files.length===2,'unexpected write or download');
  return 'EE101 · latest to earlier review, staff exclusion, appeal guard, private editable copy and device revision passed';
};
