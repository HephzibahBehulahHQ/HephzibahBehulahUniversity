// Run with a fresh unsigned Playwright page. Muted playback only.
async function verifyFilmPlayback(page,base,lessons) {
  const root=new URL('/',base).href;
  if(!lessons.length)throw Error('Missing classroom manifest');
  const checks=[];
  for(const [key,id] of lessons){
    const path='#/lesson/'+id.split('-')[0]+'/'+id;
    await page.goto(root+path,{waitUntil:'domcontentloaded'});
    const player=page.locator('video[src*="/'+key+'.mp4"],video:has(source[src*="/'+key+'.mp4"])');
    await player.waitFor({state:'attached',timeout:8000});
    await player.evaluate(v=>{
      v.muted=true;
      const track=v.querySelector('track[srclang=en]');
      if(!track)throw Error('Missing English track');
      track.track.mode='showing';
      v.play().catch(()=>{});
    });
    try {
      await page.waitForFunction(key=>[...document.querySelectorAll('video')].some(v=>
        v.currentSrc.includes('/'+key+'.mp4') && v.currentTime>0.25 && v.videoWidth>0 &&
        v.querySelector('track[srclang=en]')?.readyState===2),key,{timeout:15000});
      checks.push(await player.evaluate((v,id)=>{
        v.pause();
        const cues=Array.from(v.querySelector('track[srclang=en]').track.cues);
        if(!cues.length||v.duration<120||cues.some((c,i)=>!c.text.trim()||c.startTime>=c.endTime||c.endTime>v.duration+0.15||(i&&c.startTime<cues[i-1].startTime)))throw Error('Check caption timing for '+id);
        return [id,v.duration,cues.length];
      },id));
    } catch(e){throw Error(id+' '+e.message)}
  }
  return checks;
}
module.exports=verifyFilmPlayback;
if(require.main===module){
  const {chromium}=require('playwright-core');
  const {lessons}=require('./check-classroom-links.cjs');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
    try {
      console.log(await verifyFilmPlayback(await browser.newPage(),process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/',lessons));
    } finally {await browser.close()}
  })().catch(error=>{console.error(error);process.exitCode=1});
}
