// Supply an isolated campus page. Never use a real member, session or file.
async function verifyPortfolioCollection(t){
  const assert=(ok,label)=>{if(!ok)throw Error('EE101 collection · '+label)};
  const q=id=>t.locator('#member #'+id);
  const divider={format:'hbu.ee101.m2.practice/1',module:'EE101-M2',notes:['test note','',''],
    readings:[{values:[5,1000,2000],prediction:3.3}]};
  const meter={format:'hbu.ee101.experiment/1',module:4,note:'meter note',
    trials:[{values:[3.32],prediction:3.28}]};
  let mode='both',logout=0,unexpected=0;
  const reads=[];
  let release,started;
  const delayed=new Promise(r=>release=r);
  const pending=new Promise(r=>started=r);
  await t.route('https://*.supabase.co/**',async route=>{
    const req=route.request(),path=new URL(req.url()).pathname;
    const respond=(json,status=200)=>route.fulfill({status,json,headers:{
      'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'}});
    if(req.method()==='OPTIONS')return respond({});
    if(path.endsWith('/otp'))return respond({});
    if(path.endsWith('/verify'))return respond({access_token:'fixture',expires_in:900});
    if(path.endsWith('/logout')){logout++;return respond({})}
    const body=req.postDataJSON();
    if(!path.endsWith('-practice')||body.action!=='read'){unexpected++;return respond({},400)}
    reads.push(body.module);
    if(body.module==='EE101-M1'||mode==='empty'||mode==='partial'&&body.module==='EE101-M4')
      return respond({status:'empty'});
    if(mode==='delayed'&&body.module==='EE101-M4'){
      started();
      await delayed;
      return respond({status:'ok',document:meter,revision:4}).catch(()=>{});
    }
    if(mode==='error'&&body.module==='EE101-M4')return respond({},500);
    if(mode==='inactive'&&body.module==='EE101-M4')return respond({},403);
    const doc=body.module==='EE101-M2'||mode==='invalid'?divider:meter;
    return respond({status:'ok',document:{...doc,irrelevant:'omit'},revision:3,savedAt:new Date().toISOString()});
  });
  const signIn=async()=>{
    await t.evaluate(()=>location.hash='/dashboard');
    await t.locator('#app [data-member]').first().click();
    await q('address').fill('student@example.invalid');
    await q('send').click();
    await q('otp').fill('123456');
    await t.locator('#member form button').last().click();
    await q('start-portfolio').click();
    assert(await q('collect-records').evaluate(e=>e===document.activeElement),'focus');
  };
  const check=async state=>{
    mode=state;reads.length=0;
    await q('collect-records').click();
    await t.waitForFunction(()=>!document.querySelector('#collect-records')?.disabled);
    assert(reads.join(',')==='EE101-M2,EE101-M4','only two requested reads');
  };
  const download=async()=>{
    const [file]=await Promise.all([t.waitForEvent('download'),q('collect-download').click()]);
    assert(file.suggestedFilename()==='EE101-portfolio-v1.json','name');
    const parts=[];
    for await(const part of await file.createReadStream())parts.push(part);
    const buffer=Buffer.concat(parts),data=JSON.parse(buffer.toString());
    assert(!buffer.toString().match(/omit|example.invalid|fixture|savedAt|revision/),'metadata');
    assert(data.report===''&&data.project===null,'partial portfolio only');
    return {buffer,data};
  };
  await signIn();
  await check('partial');
  const first=await download();
  assert(first.data.divider.notes[0]==='test note'&&first.data.meter===null,'one record');
  for(const state of ['empty','error','invalid']){
    await check(state);
    assert(!await q('collect-download').isVisible()&&!await q('collect-open').count(),'stale download '+state);
  }
  await check('both');
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:820});
    assert(await t.locator('#member').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'width '+width);
  }
  const both=await download();
  assert(both.data.meter.note==='meter note'&&both.data.divider.readings[0].prediction===3.3,'both records');
  await q('collect-open').click();
  await t.locator('#pf-draft').waitFor();
  assert(!await t.locator('#member').isVisible()&&await t.locator('#pf-save').isDisabled(),'signed out and empty');
  await t.locator('#pf-draft').setInputFiles({name:'EE101-portfolio-v1.json',mimeType:'application/json',buffer:both.buffer});
  await t.waitForFunction(()=>!document.querySelector('#pf-save').disabled);
  assert(await t.locator('#pf-show').isDisabled(),'missing evidence');
  assert((await t.locator('#pf-meter-info').innerText()).startsWith('1 meter trial'),'reopened meter');
  assert((await t.locator('#pf-divider-info').innerText()).startsWith('1 divider trial'),'reopened divider');
  assert(logout===1&&!unexpected,'sign-out and no uploads');
  await t.reload();
  await signIn();await check('inactive');
  await q('address').waitFor();
  assert(!await q('collect-download').count()&&!await q('address').inputValue()&&!unexpected,'membership cleared');
  await t.reload();
  await signIn();
  mode='delayed';
  await q('collect-records').click();
  await Promise.race([pending,t.waitForTimeout(5000).then(()=>{throw Error('missing delayed read')})]);
  try{
    await t.keyboard.press('Escape');
    await t.waitForFunction(()=>!document.querySelector('#member').open);
    await t.locator('#app [data-member]').first().click();
  }finally{release()}
  await q('address').waitFor();
  assert(!await q('collect-download').count()&&!await q('address').inputValue()&&!unexpected,'close during second read');
  return 'EE101 · close during read, partial, empty, unavailable, invalid, both, logout, manual reopen, inactive and no uploads passed';
}
module.exports=verifyPortfolioCollection;