async function verifyFilms(t){
 for(let route of ['welcome','campus-life']){
   await t.evaluate(k=>location.hash='/'+k,route);
   let v=t.locator('video[controls]');await v.waitFor();
   await v.evaluate(async v=>{v.muted=true;v.textTracks[0].mode='showing';await v.play()});
   await t.waitForFunction(()=>{let v=document.querySelector('video[controls]');return v?.currentTime>.15&&v.textTracks[0]?.cues?.length===16});
   console.log(route,await v.evaluate(v=>[v.duration,v.textTracks[0].cues.length,v.currentSrc]));
 }
 return 'Both film pages played with captions'
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyFilms(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
