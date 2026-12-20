async function verifyMember(t){
 const calls=[];
 let releaseRead;
 const gate=new Promise(resolve=>releaseRead=resolve);
 let progress=null,record=null,mode='ok';
 await t.route('https://*.supabase.co/**',async route=>{
  const req=route.request(),path=new URL(req.url()).pathname;
  const body=req.postDataJSON()||{};
  calls.push(path);
  const send=(json,status=200)=>route.fulfill({status,json,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'}});
  if(path.endsWith('/otp'))return send({},body.create_user===false?200:400);
  if(path.endsWith('/verify'))return send({access_token:'fixture',expires_in:900});
  if(path.endsWith('/logout'))return send({});
  if(mode==='inactive')return send({status:'inactive'},403);
  if(body.action==='progress'){
   if(body.course!=='EE101')return send({},400);
   if(body.reviewed){
    if(mode==='conflict'||body.revision!==(progress?.revision||0))return send({status:'conflict'},409);
    progress={status:'ok',reviewed:body.reviewed,revision:body.revision+1,savedAt:new Date().toISOString()};
   }
   return send(progress||{status:'empty'});
  }
  if(body.action==='read')await gate;
  if(body.action==='save'){
   if(body.revision!==0||mode==='conflict')return send({status:'conflict'},409);
   record={status:'ok',document:body.document,revision:1,savedAt:new Date().toISOString()};
  }
  return send(record||{status:'empty'});
 });
 const loc=s=>t.locator('#member '+s);
 const wait=s=>t.getByText(s,{exact:false}).first().waitFor({state:'visible'});
 await t.evaluate(()=>location.hash='/dashboard');
 const open=t.locator('#app [data-member]');
 await open.click();
 await t.keyboard.press('Escape');
 await t.waitForFunction(()=>!document.querySelector('#member').open);
 if(!await open.evaluate(el=>document.activeElement===el))throw Error('focus');
 await open.click();
 await loc('#address').fill('member@example.invalid');
 await loc('#send').click();
 await loc('#otp').fill('123456');
 if(!await loc('#send').isDisabled())throw Error('resend');
 await loc('form button').last().click();
 await loc('#module').waitFor();
 if(!await loc('#module').isDisabled())throw Error('module selectable during initial read');
 releaseRead();
 await wait('No cloud copy');
 await loc('#progress').click();await wait('No progress saved');
 if(await loc('#modules input').count()!==16||await loc('#open-portfolio').isVisible())throw Error('empty checklist handoff');
 await loc('#modules input').first().check();
 await wait('Unsaved changes');
 await wait('This window closes at');
 const backup=t.waitForEvent('download');await loc('#backup').click();
 const download=await backup;
 if(download.suggestedFilename()!=='EE101-study-checklist.txt')throw Error('backup');
 const chunks=[];
 for await(const chunk of await download.createReadStream())chunks.push(chunk);
 const text=Buffer.concat(chunks).toString('utf8');
 const load=(data,name='EE101-study-checklist.txt')=>loc('#import-checklist').setInputFiles({
  name,mimeType:'text/plain',buffer:Buffer.from(data)
 });
 t.once('dialog',d=>d.dismiss());await t.keyboard.press('Escape');
 if(!await loc('#modules input').first().isChecked())throw Error('dismiss');
 await t.context().setOffline(true);await loc('#save-progress').click();await wait('Offline.');await t.context().setOffline(false);
 await loc('#save-progress').click();await wait('Progress saved');
 await loc('#reload-progress').click();await wait('Progress saved');
 if(await loc('a').getAttribute('href')!=='#/lesson/EE101/EE101-M1-L2')throw Error('resume');
 const count=calls.length;
 const second=text.replace('[x] EE101-M1-L1','[ ] EE101-M1-L1').replace('[ ] EE101-M1-L2','[x] EE101-M1-L2');
 await load(text);await wait('No new lessons');
 await load(second,'checklist.json');await wait('Choose an unmodified');
 await load(second.replace('EE101-M1-L2','EE101-M5-L2'));await wait('Choose an unmodified');
 await load(second);await loc('#checklist-preview').waitFor();
 if(await loc('#checklist-additions li').count()!==1||!(await loc('#checklist-additions').textContent()).includes('EE101-M1-L2'))throw Error('preview');
 if(!await loc('#checklist-summary').evaluate(el=>document.activeElement===el))throw Error('preview focus');
 await loc('#save-progress').click();await wait('Cancel import first');
 await loc('#cancel-import').click();
 if(await loc('#modules input').nth(1).isChecked()||!await loc('#modules input').first().isChecked())throw Error('cancel import');
 await loc('#modules input').nth(2).check();
 await load(second);await loc('#add-lessons').click();
 await wait('Unsaved changes');
 if(await loc('#modules input:checked').count()!==3||calls.length!==count||progress.revision!==1)throw Error('local additive import');
 await t.context().setOffline(true);await loc('#save-progress').click();await wait('Offline.');await t.context().setOffline(false);
 if(await loc('#modules input:checked').count()!==3||calls.length!==count)throw Error('offline import');
 mode='conflict';await loc('#save-progress').click();await wait('Progress changed elsewhere');
 if(!await loc('#modules input').nth(1).isChecked())throw Error('lost edits');
 for(const width of [320,768,1280]){
  await t.setViewportSize({width,height:700});
  if(!await t.locator('#member').evaluate(el=>el.scrollWidth<=el.clientWidth+1))throw Error('progress overflow '+width);
 }
 mode='ok';t.on('dialog',d=>d.accept());
 await loc('#reload-progress').click();await wait('Progress saved');
 if(await loc('#modules input').nth(1).isChecked())throw Error('conflict reload');
 await load(second);await loc('#add-lessons').click();await loc('#save-progress').click();await wait('Progress saved');
 if(progress.revision!==2||progress.reviewed.join(',')!=='EE101-M1-L1,EE101-M1-L2')throw Error('import save');
 if(await loc('a').getAttribute('href')!=='#/lesson/EE101/EE101-M1-L3')throw Error('resume after import');

 // Resolve a previous file read only after the learner leaves the checklist.
 await t.evaluate(()=>{
  const original=window.EEStudyPlan.readChecklist;
  window.EEStudyPlan.readChecklist=async file=>{
   const parsed=await original(file);
   await new Promise(resolve=>{window.finishChecklist=resolve});
   window.EEStudyPlan.readChecklist=original;
   return parsed;
  };
 });
 await load(text.replace('[ ] EE101-M2-L1','[x] EE101-M2-L1'));
 await t.waitForFunction(()=>typeof window.finishChecklist==='function');
 await loc('#files').click();await wait('No cloud copy');
 await loc('#progress').click();await wait('Progress saved');
 await t.evaluate(()=>{window.finishChecklist();delete window.finishChecklist});
 await wait('Progress saved');
 if(await loc('#checklist-preview').isVisible()||await loc('#modules input:checked').count()!==2)throw Error('stale preview');
 await loc('#files').click();await wait('No cloud copy');
 const choose=async()=>loc('#local').setInputFiles({name:'EE101-M1.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'hbu.ee101.experiment/1',module:1,trials:[],note:'ok'}))});
 await choose();await loc('#upload').click();await wait('Cloud revision 1');
 for(const width of [320,768,1280]){
  await t.setViewportSize({width,height:700});
  if(!await t.locator('#member').evaluate(el=>el.scrollWidth<=el.clientWidth+1))throw Error('overflow '+width);
 }
 await loc('#read').click();await wait('Cloud revision 1');
 await choose();mode='conflict';await loc('#upload').click();await wait('Cloud copy changed');
 await t.context().setOffline(true);await loc('#read').click();await wait('Offline.');await t.context().setOffline(false);
 // Begin from 15 confirmed ticks. A file preview or an unsaved final tick cannot open the handoff.
 const full=text.replaceAll('[ ]','[x]');
 const fifteen=full.replace('[x] EE101-M4-L4','[ ] EE101-M4-L4');
 const portfolio=loc('#open-portfolio');
 mode='ok';
 await loc('#progress').click();await wait('Progress saved');
 await load(fifteen);await loc('#add-lessons').click();await loc('#save-progress').click();await wait('Progress saved');
 if(await portfolio.isVisible()||await loc('a').getAttribute('href')!=='#/lesson/EE101/EE101-M4-L4')throw Error('15 lessons');
 await load(full);await loc('#checklist-preview').waitFor();
 if(await portfolio.isVisible())throw Error('unconfirmed preview');
 await loc('#add-lessons').click();
 if(await portfolio.isVisible())throw Error('unsaved final tick');
 mode='conflict';await loc('#save-progress').click();await wait('Progress changed elsewhere');
 if(await portfolio.isVisible())throw Error('conflicting final tick');
 mode='ok';await loc('#reload-progress').click();await wait('Progress saved');
 const last=loc('#modules input').last();
 await last.check();await loc('#save-progress').click();await portfolio.waitFor();
 if(progress.reviewed.length!==16)throw Error('unacknowledged progress');
 await loc('#modules summary').last().click();
 await last.uncheck();
 if(await portfolio.isVisible())throw Error('unsaved removal');
 mode='conflict';await loc('#save-progress').click();await wait('Progress changed elsewhere');
 await last.check();
 if(await portfolio.isVisible())throw Error('conflict hidden by restoring local ticks');
 mode='ok';await loc('#reload-progress').click();await portfolio.waitFor();
 await t.evaluate(()=>{
  const original=window.EEStudyPlan.readChecklist;
  window.EEStudyPlan.readChecklist=async file=>{
   const parsed=await original(file);
   await new Promise(resolve=>{window.finishFullImport=resolve});
   window.EEStudyPlan.readChecklist=original;
   return parsed;
  };
 });
 await load(full);await t.waitForFunction(()=>typeof window.finishFullImport==='function');
 if(await portfolio.isVisible())throw Error('pending import');
 await t.evaluate(()=>{window.finishFullImport();delete window.finishFullImport});
 await wait('No new lessons');await portfolio.waitFor();
 for(const width of [320,1440]){
  await t.setViewportSize({width,height:720});
  if(!await t.locator('#member').evaluate(el=>el.scrollWidth<=el.clientWidth+1))throw Error('handoff overflow '+width);
 }
 const logout=t.waitForRequest(r=>new URL(r.url()).pathname==='/auth/v1/logout');
 await portfolio.press('Enter');await logout;
 await t.locator('#pf-draft').waitFor();
 if(!await t.evaluate(()=>location.hash==='#/portfolio/EE101'&&!document.querySelector('#member').open&&
   !document.querySelector('#member section').childElementCount&&document.querySelector('#pf-save').disabled&&
   document.querySelector('#pf-report').value===''))throw Error('handoff retained private state');
 const afterLogout=calls.length;
 const draft={activity:'EE101-portfolio-v1',divider:null,project:null,meter:null,report:'Synthetic device-only note'};
 await t.locator('#pf-draft').setInputFiles({name:'EE101-portfolio-v1.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(draft))});
 await t.waitForFunction(()=>document.querySelector('#pf-report').value==='Synthetic device-only note');
 if(calls.length!==afterLogout)throw Error('local draft sent a member request');
 await t.evaluate(()=>location.hash='/dashboard');
 await open.waitFor();
 if(await t.locator('.study-plan progress').evaluate(el=>el.value)!==0)throw Error('member ticks entered guest checklist');
 if(!calls.includes('/auth/v1/logout'))throw Error('logout');
 await t.reload();
 progress=null;record=null;mode='ok';
 await open.click();
 await loc('#address').fill('second@example.invalid');
 await loc('#send').click();await loc('#otp').fill('123456');await loc('form button').last().click();
 await wait('No cloud copy');await loc('#progress').click();await wait('No progress saved');
 if(await portfolio.isVisible()||await loc('#modules input:checked').count()||await t.locator('#pf-report').count())throw Error('second fixture retained previous state');
 await loc('#files').click();await wait('No cloud copy');await loc('#exit').click();
 await t.waitForFunction(()=>!document.querySelector('#member section').childElementCount);
 await t.reload();
 await open.click();mode='inactive';
 await loc('#address').fill('other@example.invalid');
 await loc('#send').click();await loc('#otp').fill('123456');await loc('form button').last().click();
 await wait('An active University membership');
 if(await loc('#download').count()||await loc('#address').inputValue())throw Error('identity reset');
 return calls;
}
module.exports = verifyMember;
