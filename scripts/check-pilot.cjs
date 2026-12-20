async function verifyPilot(page) {
  function check(condition, name) { if (!condition) throw Error(name); }
  const go = async i => {
    await page.evaluate(n=>location.hash='#/lesson/EE101/EE101-M2-L'+n,i);
    await page.waitForSelector(['#ee-film','.ee-bars','#capture','#checklist'][i-1]);
  };
  const lookup = s=>page.locator(s);
  const films=await page.evaluate(()=>window.stories);
  check(films.length===9,'Expected nine films');
  for(const e of films){
    await page.evaluate(id=>location.hash='#/lesson/'+id.split('-')[0]+'/'+id,e.id);
    await page.waitForFunction(k=>document.querySelector('video source')?.src.endsWith('/'+k+'.mp4') && document.querySelector('video').readyState>=1,e.key);
    const data=await page.evaluate(async()=>{
      const v=document.querySelector('video');
      const track=v.textTracks[0];
      track.mode='hidden';
      for(let n=0;n<300&&(track.cues?.length??0)<16;n++) await new Promise(r=>setTimeout(r,40));
      return [v.duration,v.videoWidth,v.videoHeight,track.cues?.length,track.cues?.[15]?.endTime];
    });
    check(data.join(',')==='128,1080,1920,16,128',e.key+' '+data);
    check(await lookup('.ee-details p').count()===16,'transcript '+e.key);
    if(e.key!=='divider'){
      await lookup('input[value="'+e.correct+'"]').check();
      await lookup('#review').click();
      check((await lookup('#response').textContent()).startsWith('Correct.'),e.key);
    }
  }
  for(const id of ['EE101-M4-L1','TR102-M3-L1','AI103-M4-L1','EV101-M3-L1','PO101-M2-L1']){
    await page.evaluate(id=>location.hash='#/lesson/'+id.split('-')[0]+'/'+id,id);
    await page.waitForFunction(id=>location.hash.endsWith(id)&&document.querySelector('.faculty-practice details:not([open])'),id);
    const answer=lookup('.faculty-practice details p');
    check(!await answer.isVisible(),'initial reveal '+id);
    await lookup('.faculty-practice summary').click();
    check(await answer.isVisible() && (await answer.innerText()).length>40,'answer '+id);
  }
  await go(1);
  await lookup('#r1').fill('0');
  await lookup('#calculate').press('Enter');
  check((await lookup('#calculated').textContent()).includes('Enter'),'reject zero');
  await go(2);
  check((await lookup('.ee-bars').innerText()).includes('5.556'),'power');
  await go(3);
  await lookup('#calculate').click();
  check(await lookup('#capture').isDisabled(),'prediction required');
  for(const r of ['2000','4000']){
    await lookup('#prediction').fill('3');
    await lookup('#r2').fill(r);
    await lookup('#calculate').click();
    await lookup('#capture').click();
    check(await lookup('#capture').isDisabled(),'prevent duplicate');
  }
  await go(4);
  for(let i=0;i<3;i++)await lookup('#note-'+i).fill(['3.33 V then 4 V','No load','Ideal circuit'][i]);
  check(await lookup('#checklist li').filter({hasText:'Included'}).count()===5,'checklist');
  await page.evaluate(()=>{
    const click=HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click=function(){
      HTMLAnchorElement.prototype.click=click;
      window.practiceExport=fetch(this.href).then(r=>r.text());
    };
  });
  await lookup('#ee-download').click();
  const raw=await page.evaluate(()=>window.practiceExport);
  check(JSON.parse(raw).readings[1].result.volts===4,'export');
  await page.reload();
  await page.waitForSelector('#ee-file',{state:'attached'});
  check(await lookup('.ee-reading').count()===0,'clear on reload');
  const open = text=>lookup('#ee-file').setInputFiles({name:'practice.json',mimeType:'application/json',buffer:Buffer.from(text)});
  await open(raw);
  await page.waitForSelector('.ee-reading');
  check(await lookup('#note-2').inputValue()==='Ideal circuit','restore notes');
  await open('{"format":"wrong"}');
  await page.waitForFunction(()=>document.querySelector('#file-status').innerText.includes('unchanged'));
  check(await lookup('.ee-reading').count()===2,'preserve draft');
  for(const width of [320,390,1440]){
    await page.setViewportSize({width,height:844});
    for(const i of [1,2,3,4]){
      await go(i);
      check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width+' '+i);
    }
  }
  return 'Nine films, captions, feedback, practice file round trip, invalid data and responsive layouts passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyPilot(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
