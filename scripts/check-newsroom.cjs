async function verifyNewsroom(t,base){
  const assert=(ok,message)=>{if(!ok)throw Error(message)};
  const failures=[];
  t.on('pageerror',e=>failures.push(e.message));
  await t.route('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm',r=>r.fulfill({contentType:'application/javascript',headers:{'Access-Control-Allow-Origin':'*'},body:`
    export const KokoroTTS={async from_pretrained(){return {async generate(text,{speed}){
      if(!text.trim())throw Error('Narrated a hold');
      return {audio:new Float32Array(text.startsWith('Use May')&&speed===1?120001:2400).fill(1.05),sampling_rate:24000}
    }}}};
  `}));
  await t.goto(base);
  await t.waitForSelector('#speak:enabled');
  assert(await t.locator('#cue option').count()===72,'Missing scenes');
  assert(await t.isDisabled('#render'),'Premature export');
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:820});
    assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Layout overflow '+width);
    await t.selectOption('#cue',{index:6});
    assert((await t.innerText('#words')).includes('Silent pause'),'Hold');
    await t.selectOption('#cue',{index:71});
    assert((await t.innerText('#words')).includes('repeat your check'),'Last cue');
  }
  await t.click('#play');
  await t.click('#speak');
  await t.waitForSelector('#stop:enabled');
  await t.click('#stop');
  await t.waitForSelector('#speak:enabled');
  assert(await t.isDisabled('#render'),'Incomplete speech');
  await t.click('#speak');
  await t.waitForSelector('#render:enabled',{timeout:15000});
  assert(await t.locator('#progress').evaluate(p=>p.value===66),'Voice count');
  assert(!failures.length,failures.join(', '));
  console.log('72 scenes, mobile and desktop, stop/resume, speech levels, retry and render gate passed');
}
module.exports=verifyNewsroom;