// Serve proposal/ on a dedicated secure origin. Supply a clean Playwright page and study-hall.html URL.
// Voice fixtures are tones. Never use these files as teaching media or approve narration from this test.
// Set render=true for full 5,040-frame AVC and real AAC mux/decode checks with the production media tools.
async function verifyStudyHall(t,base,{render=false}={}){
  const assert=(ok,message)=>{if(!ok)throw Error(message)};
  const failures=[];
  const onError=e=>failures.push(e.message);
  t.on('pageerror',onError);
  const model='https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/+esm';
  const fixture=r=>r.fulfill({contentType:'application/javascript',headers:{'Access-Control-Allow-Origin':'*'},body:`
    export const KokoroTTS={async from_pretrained(){return {async generate(text,{speed}){
      if(!text.trim())throw Error('Missing spoken text');
      const count=text.startsWith('Would you buy')&&speed===1?91201:24000;
      return {audio:Float32Array.from({length:count},(_,i)=>1.05*Math.sin(2*Math.PI*440*i/24000)),sampling_rate:24000}
    }}}};
  `});
  await t.route(model,fixture);
  try{
    await t.goto(base);
    await t.waitForSelector('#speak:enabled');
    assert(await t.locator('#cue option').count()===42,'Missing cues');
    assert(await t.isDisabled('#render'),'Premature export');
    for(const width of [320,1440]){
      await t.setViewportSize({width,height:820});
      assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Layout overflow '+width);
      await t.selectOption('#cue',{index:41});
      assert((await t.innerText('#words')).includes('Name one assumption'),'Last cue');
    }
    await t.click('#play');
    const take=async(mode)=>{
      await t.evaluate(mode=>{
        const length=mode==='long'?91201:24000;
        const data=new ArrayBuffer(44+length*2),view=new DataView(data);
        for(const [i,s] of [[0,'RIFF'],[8,'WAVEfmt '],[36,'data']])new Uint8Array(data,i,s.length).set(new TextEncoder().encode(s));
        for(const [i,v] of [[4,data.byteLength-8],[16,16],[24,24000],[28,48000],[40,length*2]])view.setUint32(i,v,true);
        for(const [i,v] of [[20,1],[22,mode==='stereo'?2:1],[32,2],[34,16]])view.setUint16(i,v,true);
        if(mode!=='silent')for(let i=0;i<length;i++)view.setInt16(44+2*i,15000*Math.sin(i*.12),true);
        const dt=new DataTransfer();
        dt.items.add(new File([data],'teacher.wav',{type:'audio/wav'}));
        const el=document.querySelector('#take');
        el.files=dt.files;el.dispatchEvent(new Event('change'));
      },mode);
      await t.waitForSelector('#take:enabled');
    };
    for(const bad of ['silent','stereo','long']){
      await take(bad);
      assert(await t.isDisabled('#render')&&await t.locator('#progress').evaluate(p=>p.value===0),'Accepted '+bad);
    }
    await take('valid');
    assert((await t.innerText('#words')).includes('Imported WAV'),'Missing replacement');
    await t.click('#speak');
    await t.waitForSelector('#stop:enabled');await t.click('#stop');
    await t.waitForSelector('#speak:enabled');
    assert(await t.isDisabled('#render'),'Incomplete speech');
    await t.click('#speak');await t.waitForSelector('#render:enabled',{timeout:15000});
    assert(await t.locator('#progress').evaluate(p=>p.value===42),'Voice count');
    await t.selectOption('#cue',{index:0});
    assert((await t.innerText('#words')).includes('1.04'),'Failed long line recovery');
    await t.selectOption('#cue',{index:41});
    assert((await t.innerText('#words')).includes('Imported WAV'),'Imported take overwritten');
    if(render){
      await t.click('#render');
      await t.waitForSelector('#render:enabled',{timeout:600000});
      assert(await t.isVisible('video'),await t.innerText('#message'));
      await t.evaluate(()=>{document.querySelector('track').track.mode='hidden'});
      await t.waitForFunction(()=>document.querySelector('track').track.cues?.length===42);
      assert(await t.evaluate(()=>document.querySelector('track').track.cues[41].endTime===168),'Caption endpoint');
      await take('valid');
      assert(!await t.locator('#review a').count(),'Stale review');
    }
    assert(!failures.length,failures.join(', '));
    return 'EV104-M2-L1 · 42 cues, WAV checks, stop/resume, retries and mobile layout passed'+(render?' with full review encode and decoded track checks':'');
  }finally{await t.unroute(model,fixture);t.off('pageerror',onError)}
}
module.exports=verifyStudyHall;
