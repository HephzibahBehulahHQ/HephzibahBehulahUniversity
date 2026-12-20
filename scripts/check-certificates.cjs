async function verifyCertificates(t){
  const assert=(ok,what)=>{if(!ok)throw Error(what)};
  const code='11111111-2222-4333-8444-555555555555';
  let state='unknown',calls=0,record='';
  const q=s=>t.locator(s);
  await t.route('https://*.supabase.co/**',async route=>{
    const url=new URL(route.request().url());let json={status:'empty'};
    if(url.pathname==='/auth/v1/verify')json={access_token:'synthetic-local-only',expires_in:900};
    if(url.pathname.endsWith('/hephzibah-university-certificate')){
      const data=route.request().postDataJSON();calls++;
      if(state==='offline')return route.abort();
      if(data.action==='check'){
        assert(data.code===code&&Object.keys(data).length===2,'public request');
        json={status:state};
      }else{
        assert(data.action==='mine'&&Object.keys(data).length===1,'member request');
        json=state==='unknown'?{status:state}:{status:state,code,issuedAt:'2026-01-02T00:00:00Z'};
      }
    }
    await route.fulfill({status:200,json,headers:{'access-control-allow-origin':'*'}});
  });
  await q('footer [href="#/verify"]').click();
  const field=q('#verification-code'),result=q('#certificate-check output');
  await field.fill('wrong');await field.press('Enter');
  assert(!calls&&(await result.innerText()).includes('format'),'invalid format');
  for(const [status,label] of [['valid','Valid ·'],['held','On hold'],['revoked','Revoked'],['unknown','No matching'],['offline','Status unavailable']]){
    state=status;await field.fill(code);await field.press('Enter');
    await t.waitForFunction(label=>document.querySelector('#certificate-check output').textContent.startsWith(label),label);
    assert(!t.url().includes(code)&&!(await result.innerText()).includes(code),'code privacy');
    for(const width of [320,1440]){
      await t.setViewportSize({width,height:800});
      assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'layout '+width);
    }
    await q('#certificate-check button[type=reset]').click();
    assert(!(await result.textContent())&&!(await field.inputValue()),'reset');
  }
  state='unknown';await q('#app [data-member]').first().click();
  await q('#address').fill('test@example.invalid');await q('#send').click();
  await q('#otp').fill('123456');await q('#otp').press('Enter');
  for(state of ['unknown','held','revoked','valid']){
    await q('#award').click();await q('#award-state').waitFor();
    assert(await q('#award-record button').count()===(state==='valid'?1:0),'download gate '+state);
    if(state==='valid'){
      const d=t.waitForEvent('download');await q('#award-record button').click();
      const stream=await (await d).createReadStream();const chunks=[];for await(const chunk of stream)chunks.push(chunk);
      const content=Buffer.concat(chunks).toString('utf8');
      record=content;
      assert(content.includes(code)&&content.includes('#/verify')&&!content.includes('example.invalid'),'verification record');
    }
    await q('#award-back').click();
  }
  await t.keyboard.press('Escape');
  await t.waitForFunction(()=>!document.querySelector('#member section').textContent);
  await q('#record-open summary').press('Enter');
  const choose=async text=>q('#record-file').setInputFiles({name:'EE101-verification.txt',mimeType:'text/plain',buffer:Buffer.from(text)});
  const before=calls;
  await field.fill('unfinished');
  for(const bad of [record.replace('EE101','EE102'),record.replace('2026-01-02','2026-02-31'),record+' extra',record.replace(code,'invalid'),'x'.repeat(2049)]){
    await choose(bad);
    await t.waitForFunction(()=>document.querySelector('#record-info').textContent.includes('not recognised'));
    assert(await q('#record-use').isHidden()&&await field.inputValue()==='unfinished'&&calls===before,'reject invalid file');
  }
  await choose(record);await q('#record-cancel').press('Enter');
  assert(await field.inputValue()==='unfinished'&&!await q('#record-info').textContent(),'cancel');
  await choose(record);await q('#record-use').waitFor();
  await field.fill(code);assert(await q('#record-use').isHidden(),'discard on edit');
  await choose(record);await q('#record-use').waitFor();await field.press('Enter');
  assert(calls===before&&await q('#record-use').evaluate(e=>e===document.activeElement),'pending preview');
  await q('#certificate-check button[type=reset]').click();
  assert(!await field.inputValue()&&await q('#record-use').isHidden(),'reset preview');
  await choose(record.replaceAll('\n','\r\n')+'\r\n');await q('#record-use').waitFor();
  assert((await q('#record-info').innerText()).includes('Status unchecked')&&!await field.inputValue(),'preview only');
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:800});
    assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'preview layout '+width);
  }
  await q('#record-use').press('Enter');
  assert(await field.inputValue()===code&&calls===before,'local only');
  state='revoked';await field.press('Enter');
  await t.waitForFunction(()=>document.querySelector('#certificate-check output').textContent.startsWith('Revoked'));
  assert(calls===before+1&&!t.url().includes(code),'fresh register lookup');
  await t.unroute('https://*.supabase.co/**');
  return 'Local record round trip, rejection, fresh revocation, simulated valid, held, revoked, unknown, offline, member record, reset and two widths passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyCertificates(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
