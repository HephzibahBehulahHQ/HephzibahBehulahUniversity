async function verifyMember(t){
 const calls=[];
 let record=null,mode='ok';
 await t.route('https://*.supabase.co/**',async route=>{
  const req=route.request(),path=new URL(req.url()).pathname;
  const body=req.postDataJSON()||{};
  calls.push(path);
  const send=(json,status=200)=>route.fulfill({status,json,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'}});
  if(path.endsWith('/otp'))return send({},body.create_user===false?200:400);
  if(path.endsWith('/verify'))return send({access_token:'fixture',expires_in:900});
  if(path.endsWith('/logout'))return send({});
  if(mode==='inactive')return send({status:'inactive'},403);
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
 await wait('No cloud copy');
 t.on('dialog',d=>d.accept());
 const choose=async()=>loc('#local').setInputFiles({name:'EE101-M1.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({format:'hbu.ee101.experiment/1',module:1,trials:[],note:'ok'}))});
 await choose();await loc('#upload').click();await wait('Cloud revision 1');
 for(const width of [320,768,1280]){
  await t.setViewportSize({width,height:700});
  if(!await t.locator('#member').evaluate(el=>el.scrollWidth<=el.clientWidth+1))throw Error('overflow '+width);
 }
 await loc('#read').click();await wait('Cloud revision 1');
 await choose();mode='conflict';await loc('#upload').click();await wait('Cloud copy changed');
 await t.context().setOffline(true);await loc('#read').click();await wait('Offline.');await t.context().setOffline(false);
 await loc('#exit').click();
 await t.waitForFunction(()=>document.querySelector('#member section').childElementCount===0);
 if(!calls.includes('/auth/v1/logout'))throw Error('logout');
 await t.reload();
 await open.click();mode='inactive';
 await loc('#address').fill('other@example.invalid');
 await loc('#send').click();await loc('#otp').fill('123456');await loc('form button').last().click();
 await wait('An active University membership');
 if(await loc('#download').count()||await loc('#address').inputValue())throw Error('identity reset');
 return calls;
}
module.exports = verifyMember;
