'use strict';
// On a fresh disposable campus page with service workers blocked, call this helper
// once, then close the context. It replaces fetch and blocks external account traffic.
// No real mailbox, authentication, member records or server isolation are tested.
module.exports=async function verifyMemberSwitch(page){
  const check=(ok,label)=>{if(!ok)throw Error('EE101 member switch · '+label)};
  const escaped=[];
  await page.route('https://*.supabase.co/**',route=>{
    escaped.push(route.request().method());
    return route.abort();
  });
  await page.evaluate(()=>location.hash='/dashboard');
  const launch=page.locator('#app [data-member]').first();
  await launch.waitFor();
  await page.evaluate(()=>{
    const people={
      alpha:{count:13,attempt:7,event:'approve',status:'valid',year:2024},
      beta:{count:2,attempt:3,event:'resolve',status:'revoked',year:2025}
    };
    const f=window.memberSwitchFixture={calls:[],errors:[],leaks:[],delay:false};
    const identity=(name,kind)=>'00000000-0000-4000-8000-0000000000'+
      (name==='alpha'?'1':'2')+(kind==='receipt'?'1':'2');
    const invalid=()=>{f.errors.push('Unexpected request');return Response.json({}, {status:400})};
    // Select data from the synthetic identity on each request. Changing the
    // visible dialog or starting another sign-in never changes a pending reply.
    window.fetch=async(url,init={})=>{
      const path=new URL(url,location.href).pathname;
      const body=JSON.parse(init.body||'{}');
      if(init.method!=='POST')return invalid();
      if(path==='/auth/v1/otp'&&body.create_user===false)return Response.json({});
      if(path==='/auth/v1/verify'){
        const name=body.email.split('@')[0];
        if(!Object.hasOwn(people,name))return invalid();
        return Response.json({access_token:'synthetic-'+name,expires_in:900});
      }
      const who=(init.headers?.Authorization||'').replace('Bearer synthetic-','');
      if(!Object.hasOwn(people,who))return invalid();
      if(path==='/auth/v1/logout'){
        f.calls.push(who+' logout');
        return Response.json({});
      }
      const {count,attempt,event,status,year}=people[who];
      const at=year+'-03-16T12:00:00Z';
      const receipt=identity(who,'receipt');
      const code=identity(who,'award');
      const read=(service,expected)=>{
        if(path!=='/functions/v1/hephzibah-university-'+service||
          Object.keys(body).length!==Object.keys(expected).length||
          Object.entries(expected).some(([k,v])=>body[k]!==v))return false;
        f.calls.push(who+' '+(body.action||body.operation)+' '+service);
        return true;
      };
      if(read('practice',{action:'read',module:'EE101-M1'}))return Response.json({status:'empty'});
      if(read('practice',{action:'progress',course:'EE101'})){
        const reviewed=Array.from({length:count},(_,i)=>'EE101-M'+(1+Math.floor(i/4))+'-L'+(1+i%4));
        return Response.json({status:'ok',reviewed,revision:count,savedAt:at});
      }
      if(read('certificate',{action:'mine'}))return Response.json({status,code,issuedAt:at});
      if(read('receipt',{action:'latest'}))return Response.json({
        status:'ok',receipt,attempt,submittedAt:at,evidence:{reason:who+' private evidence'}
      });
      if(read('review',{receipt,operation:'read'})){
        if(f.delay&&who==='alpha'){
          // Deliver a late successful response even after cancellation. A normal
          // intercepted HTTP response can disappear on abort and miss this race.
          await new Promise(resolve=>{f.release=resolve});
          f.wasAborted=init.signal.aborted;
          f.delivered=true;
        }
        return Response.json({status:'ok',role:'learner',attempt,
          history:[{event,recordedAt:at,feedback:who+' private feedback'}]});
      }
      return invalid();
    };
    f.observe=()=>{
      const member=document.querySelector('#member');
      const forbidden=['alpha@example.invalid','13 of 16 lessons','Attempt 7 received',
        'Feedback released','Valid · Issued','private evidence','private feedback',
        ...Object.keys(people).flatMap(name=>[identity(name,'receipt'),identity(name,'award')])];
      const inspect=value=>{
        if(forbidden.some(part=>value?.includes(part)))f.leaks.push('Unexpected member content');
      };
      const observer=new MutationObserver(changes=>{
        for(const change of changes){
          inspect(change.oldValue);
          for(const node of [...change.addedNodes,...change.removedNodes])inspect(node.textContent);
        }
        inspect(member.innerHTML);
      });
      inspect(member.innerHTML);
      observer.observe(member,{subtree:true,childList:true,characterData:true,characterDataOldValue:true});
    };
  });
  const el=id=>page.locator('#member #'+id);
  const login=async name=>{
    await launch.click();
    await el('address').fill(name+'@example.invalid');
    await el('send').click();
    await el('otp').fill('123456');
    await el('otp').press('Enter');
    await el('local').waitFor();
    await el('progress-summary').click();
    await page.locator('#summary-refresh:enabled').waitFor();
  };
  const summary=async()=>Promise.all(['study','attempt','feedback','award'].map(id=>el('summary-'+id).innerText()));
  const matches=(actual,expected)=>expected.every((part,i)=>actual[i].startsWith(part));
  await login('alpha');
  check(matches(await summary(),['13 of 16','Attempt 7 received','Feedback released','Valid · Issued']),'first summary');
  await page.evaluate(()=>window.memberSwitchFixture.delay=true);
  await el('summary-refresh').click();
  await page.waitForFunction(()=>!!window.memberSwitchFixture.release);
  await page.keyboard.press('Escape');
  await page.waitForFunction(()=>!document.querySelector('#member').open&&
    !document.querySelector('#summary-study')&&window.memberSwitchFixture.calls.includes('alpha logout'));
  await page.evaluate(()=>window.memberSwitchFixture.observe());
  // Advance only this isolated page beyond the existing sign-in cooldown.
  await page.clock.setFixedTime(new Date(await page.evaluate(()=>Date.now()+65000)));
  await login('beta');
  const before=await summary();
  check(matches(before,['2 of 16','Attempt 3 received','Appeal resolved','Revoked · Issued']),'second summary');
  await page.evaluate(async()=>{
    window.memberSwitchFixture.release();
    await new Promise(resolve=>setTimeout(resolve,0));
  });
  await page.waitForFunction(()=>window.memberSwitchFixture.delivered);
  check(JSON.stringify(before)===JSON.stringify(await summary()),'late response replaced second summary');
  await el('summary-refresh').click();
  await page.locator('#summary-refresh:enabled').waitFor();
  check(JSON.stringify(before)===JSON.stringify(await summary()),'second refresh');
  await page.keyboard.press('Escape');
  await page.waitForFunction(()=>window.memberSwitchFixture.calls.includes('beta logout'));
  const {calls,errors,leaks,wasAborted}=await page.evaluate(()=>{
    const {calls,errors,leaks,wasAborted}=window.memberSwitchFixture;
    return {calls,errors,leaks,wasAborted};
  });
  check(wasAborted,'first request was not cancelled');
  check(!leaks.length&&!errors.length&&!escaped.length,'cross-member content or unexpected request');
  for(const name of ['alpha','beta']){
    for(const action of ['progress practice','latest receipt','read review','mine certificate']){
      check(calls.filter(s=>s===name+' '+action).length===2,name+' '+action);
    }
  }
  check(calls.indexOf('alpha logout')<calls.indexOf('beta read practice'),'account switch order');
  return 'Two synthetic EE101 summaries, sign-out cleanup, delayed prior response and refresh passed';
};
