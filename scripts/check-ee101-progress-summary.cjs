'use strict';
// Run on a fresh isolated campus page with service workers blocked.
// All account and learning requests are intercepted. Use no real identities.
module.exports=async function verifyEE101Summary(page){
  const assert=(ok,what)=>{if(!ok)throw Error('EE101 summary · '+what)};
  const at='2026-03-04T12:00:00Z';
  const marker='PRIVATE-SYNTHETIC';
  const receipt='00000000-0000-4000-8000-000000000022';
  const code='00000000-0000-4000-8000-000000000023';
  const ids=Array.from({length:16},(_,i)=>'EE101-M'+(1+Math.floor(i/4))+'-L'+(1+i%4));
  let mode='empty',release,waiting;
  let releaseSlow,notifySlow;
  const slow=new Promise(resolve=>releaseSlow=resolve);
  const startedSlow=new Promise(resolve=>notifySlow=resolve);
  const gate=new Promise(resolve=>release=resolve);
  const started=new Promise(resolve=>waiting=resolve);
  const calls=[],unexpected=[],auth=[];
  let releaseChecklist,startChecklist;
  const checklistStarted=new Promise(resolve=>startChecklist=resolve);
  const checklistGate=new Promise(resolve=>releaseChecklist=resolve);
  const intercept=async route=>{
    const req=route.request(),path=new URL(req.url()).pathname;
    const send=(json,status=200)=>route.fulfill({status,json,headers:{
      'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'}});
    if(req.method()==='OPTIONS')return send({});
    const body=req.postDataJSON()||{};
    if(path.startsWith('/auth/'))auth.push(path);
    if(path.endsWith('/otp')&&body.create_user===false)return send({});
    if(path.endsWith('/verify'))return send({access_token:'synthetic',expires_in:900});
    if(path.endsWith('/logout'))return send({});
    const service=path.split('university-').pop();
    const expected={
      practice:body.action==='read'?{action:'read',module:'EE101-M1'}:{action:'progress',course:'EE101'},
      receipt:{action:'latest'},review:{operation:'read',receipt},certificate:{action:'mine'}
    };
    const exact=expected[service];
    if(!exact||Object.keys(body).length!==Object.keys(exact).length||
      Object.keys(exact).some(key=>body[key]!==exact[key])){
      unexpected.push(service);return send({},400);
    }
    if(body.action==='read')return send({status:'empty'});
    calls.push(service);
    if(service==='practice'){
      if(mode==='slow'){
        notifySlow();await slow;
        return send({status:'empty'}).catch(()=>{});
      }
      if(mode==='late-checklist'){
        startChecklist();await checklistGate;
        return send({status:'ok',reviewed:ids,revision:9,savedAt:at}).catch(()=>{});
      }
      if(mode==='network')return route.abort('failed');
      if(mode==='inactive')return send({status:'inactive'},403);
      if(mode==='empty')return send({status:'empty'});
      return send({status:'ok',reviewed:mode==='partial'?ids.slice(0,5):ids,revision:7,savedAt:at});
    }
    if(service==='receipt'){
      if(mode==='restricted')return send({status:'inactive'},403);
      if(mode==='empty'||mode==='partial')return send({status:'empty'});
      return send({status:'ok',receipt,attempt:2,submittedAt:at,evidence:{reason:marker}});
    }
    if(service==='review'){
      if(mode==='delay'){waiting();await gate;return send({status:'ok',role:'learner',attempt:2,history:[{event:'approve',recordedAt:at}] }).catch(()=>{})}
      const event=mode==='held'?'appeal':mode==='resolved'?'resolve':'approve';
      return send({status:'ok',role:mode==='staff'?'marker':'learner',attempt:2,
        history:mode==='pending'?[]:[{event,feedback:marker,recordedAt:at}],evidence:{reason:marker}});
    }
    if(mode==='failure')return send({},503);
    if(['valid','held','revoked'].includes(mode))return send({status:mode,code,issuedAt:at});
    return send({status:'unknown'});
  };
  await page.clock.install();
  await page.route('https://*.supabase.co/**',intercept);
  const loc=id=>page.locator('#member #'+id);
  const panel=page.locator('#member section');
  const login=async email=>{
    await page.locator('#app [data-member]').first().click();
    await loc('address').fill(email);
    await loc('send').click();
    await loc('otp').fill('123456');
    await loc('otp').press('Enter');
    await loc('local').waitFor();
    await loc('progress-summary').click();
  };
  const verify=async(...phrases)=>{
    await page.locator('#summary-refresh:enabled').waitFor();
    const text=await panel.innerText();
    for(const phrase of phrases)assert(text.includes(phrase),mode+' missing '+phrase);
    for(const secret of [receipt,code,marker,'@example.invalid'])assert(!(await panel.innerHTML()).includes(secret),'private data');
    assert(!unexpected.length,'unexpected action');
  };
  const refresh=async(next,...phrases)=>{
    mode=next;calls.length=0;
    await loc('summary-refresh').click();
    await verify(...phrases);
  };
  await page.evaluate(()=>location.hash='/dashboard');
  await login('learner@example.invalid');
  await verify('No saved checklist','No submitted attempts','No EE101 certificate on record');
  assert(!calls.includes('review'),'read without receipt');
  const visibleInDialog=locator=>locator.evaluate(node=>{
    const box=node.getBoundingClientRect(),dialog=node.closest('dialog').getBoundingClientRect();
    return box.top>=dialog.top&&box.bottom<=dialog.bottom&&box.left>=dialog.left&&box.right<=dialog.right;
  });
  const status=loc('summary-status'),retry=loc('summary-refresh'),checklist=loc('summary-checklist');
  assert(await status.getAttribute('role')==='status'&&await visibleInDialog(status),'visible summary status');
  assert(await panel.locator('h3').evaluate(n=>n===document.activeElement),'summary heading focus');
  await page.keyboard.press('Tab');
  assert(await retry.evaluate(n=>n===document.activeElement),'keyboard refresh');
  mode='slow';
  await page.keyboard.press('Enter');
  await Promise.race([startedSlow,page.waitForTimeout(5000).then(()=>{throw Error('Missing slow read')})]);
  assert(await retry.isDisabled()&&await checklist.isDisabled()&&await visibleInDialog(status)&&
    (await status.innerText()).includes('Checking')&&!(await panel.innerText()).includes('Unavailable'),'loading');
  await page.clock.fastForward(18100);
  await page.locator('#summary-refresh:enabled').waitFor();
  releaseSlow();
  assert((await status.innerText()).includes('timed out')&&await visibleInDialog(status)&&
    !(await panel.innerText()).includes('Checking'),'timeout with stable status');
  mode='valid';
  await page.keyboard.press('Enter');
  await verify('16 of 16','Feedback released','Valid · Issued');
  assert(await retry.evaluate(n=>n===document.activeElement)&&await visibleInDialog(retry),'visible retry focus');
  await page.keyboard.press('Tab');
  assert(await loc('summary-back').evaluate(n=>n===document.activeElement),'back after refresh');
  await page.keyboard.press('Tab');
  assert(await checklist.evaluate(n=>n===document.activeElement)&&await visibleInDialog(checklist),'visible checklist shortcut');
  const authCount=auth.length;
  mode='partial';calls.length=0;
  await page.keyboard.press('Enter');
  await loc('total').waitFor();
  assert((await loc('total').innerText()).startsWith('5 of 16')&&await loc('modules').locator('input:checked').count()===5,'fresh checklist read');
  assert(calls.join()==='practice'&&auth.length===authCount&&!unexpected.length,'one read without reauthentication or save');
  assert(await panel.locator('h3').evaluate(n=>n===document.activeElement)&&await visibleInDialog(panel.locator('h3')),'checklist heading focus');
  await loc('files').click();
  await loc('local').waitFor();
  await loc('progress-summary').click();
  await verify('5 of 16');
  mode='network';
  await checklist.click();
  await page.locator('#summary-checklist:enabled').waitFor();
  assert(await status.isVisible()&&(await status.innerText()).includes('unavailable')&&!await loc('total').count(),'failed checklist read');
  await refresh('network','Could not confirm your study record.');
  assert(!(await panel.innerText()).includes('Valid · Issued')&&
    !(await panel.innerText()).includes('Checking')&&await visibleInDialog(status),'network failure clears previous results');
  await refresh('partial','5 of 16','Open My study progress');
  await refresh('restricted','16 of 16','enrolment are required','Unavailable without access');
  assert(!calls.includes('review'),'read without enrolment');
  await refresh('pending','Attempt 2 received','No feedback has been released','No EE101 certificate on record');
  assert(calls.length===4&&new Set(calls).size===4,'expected four reads');
  await refresh('valid','Feedback released','Valid · Issued');
  await refresh('held','Appeal recorded','On hold · Issued');
  await refresh('resolved','Appeal resolved','No EE101 certificate on record');
  await refresh('revoked','Revoked · Issued');
  await page.context().setOffline(true);
  try{
    calls.length=0;
    await checklist.click();
    assert((await status.innerText()).includes('Reconnect to open')&&!calls.length&&!await loc('total').count(),'offline checklist');
    await loc('summary-refresh').click();
    assert((await status.innerText()).includes('Offline.')&&!calls.length,'offline read');
    assert(!(await panel.innerText()).includes('Revoked · Issued'),'stale offline status');
  }finally{await page.context().setOffline(false)}
  await refresh('staff','Unavailable. Refresh to check again.');
  assert(!(await panel.innerText()).includes('Feedback released'),'staff history');
  await refresh('failure','Feedback released','Unavailable. Refresh to check again.');
  assert(!(await panel.innerText()).includes('No EE101 certificate on record'),'failure reported as missing');
  mode='delay';
  await loc('summary-refresh').click();
  await Promise.race([started,page.waitForTimeout(5000).then(()=>{throw Error('Missing delayed feedback request')})]);
  await page.keyboard.press('Escape');
  await panel.locator('h3').waitFor({state:'detached'});
  mode='empty';
  // Advance only this isolated page past the existing 60-second request cooldown.
  await page.clock.fastForward(65000);
  await login('second@example.invalid');
  release();
  await verify('No saved checklist','No submitted attempts');
  assert(!(await panel.innerText()).includes('Feedback released'),'late response');
  await loc('summary-back').click();
  await loc('local').waitFor();
  assert(await status.count()===0&&await page.locator('#member output').innerText()==='No cloud copy for this module.','files status restored');
  mode='inactive';
  await loc('progress-summary').click();
  await loc('address').waitFor();
  assert(!await loc('summary-study').count()&&!unexpected.length,'inactive membership');
  await page.keyboard.press('Escape');
  await page.clock.fastForward(65000);
  mode='empty';
  await login('third@example.invalid');
  await verify('No saved checklist');
  const oldButton=await checklist.elementHandle();
  mode='late-checklist';calls.length=0;
  await checklist.click();
  await Promise.race([checklistStarted,page.waitForTimeout(5000).then(()=>{throw Error('Missing checklist read')})]);
  assert(await checklist.isDisabled(),'pending checklist read');
  await page.clock.fastForward(901000);
  await page.waitForFunction(()=>!document.querySelector('#member').open&&!document.querySelector('#summary-checklist'));
  releaseChecklist();
  await oldButton.evaluate(node=>node.click());
  assert(calls.join()==='practice'&&!await loc('total').count()&&!unexpected.length,'expired request or detached shortcut');
  await oldButton.dispose();
  return 'EE101 progress summary · direct checklist, same-session read, expiry, keyboard focus, timeout, network recovery, separate records, restricted access, status changes, no record writes and sign-out isolation passed';
};
