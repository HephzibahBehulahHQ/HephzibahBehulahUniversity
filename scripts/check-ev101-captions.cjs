'use strict';

// Exercise the published campus player. This does not inspect YouTube's caption settings.
async function verifyEV101Captions(page) {
  const route = '#/lesson/EV101/EV101-M3-L1';
  await page.evaluate(hash => { location.hash = hash; }, route);
  const player = page.locator('article .pilot video[aria-label="Who acted as a neighbour?"]');
  await player.waitFor({state:'attached'});
  const track = player.locator('track[kind="captions"][srclang="en"]');
  await track.waitFor({state:'attached'});
  const original = await track.evaluate(el => {
    const mode = el.track.mode;
    el.track.mode = 'hidden';
    return mode;
  });
  try {
    await page.waitForFunction(() => {
      const video = document.querySelector('article .pilot video');
      const el = video?.querySelector('track[kind="captions"][srclang="en"]');
      return el && (video.error || el.readyState === 3 || (video.readyState >= 1 && el.readyState === 2));
    }, null, {timeout: 20000});
    const data = await track.evaluate(el => {
      const video = el.parentElement;
      const lesson = video.closest('.pilot');
      return {
        video:video.currentSrc, duration:video.duration, state:el.readyState, src:el.src,
        link:lesson.querySelector('a[href*="youtube.com/watch"]')?.href,
        cues:Array.from(el.track.cues || [], c => [c.startTime,c.endTime,c.text]),
        rows:Array.from(lesson.querySelectorAll('.ee-details p'), p => [
          p.querySelector('b')?.textContent.split(' · ')[0], p.querySelector('br')?.nextSibling?.textContent
        ])
      };
    });
    return checkEV101Cues(data);
  } finally {
    await track.evaluate((el,mode) => { el.track.mode = mode; }, original);
  }
}

function checkEV101Cues({video,duration,state,src,link,cues,rows}) {
  const check = (ok,reason) => { if (!ok) throw Error('EV101-M3-L1 · '+reason); };
  check(link === 'https://www.youtube.com/watch?v=3koYXuQ5_f4','classroom link');
  check(video && new URL(video).pathname.endsWith('/films/neighbour.mp4'),'film source');
  check(Number.isFinite(duration) && Math.abs(duration-128)<0.1,'expected 128-second film');
  check(state===2 && new URL(src).pathname.endsWith('/films/neighbour.vtt'),'English track failed to load');
  check(cues.length===16 && rows.length===16,'expected 16 loaded cues and transcript entries');
  const normal = value => String(value ?? '').replace(/\s+/g,' ').trim();
  cues.forEach(([start,end,text],i) => {
    const [stamp,words] = rows[i];
    const expected = new Date(i*8000).toISOString().slice(14,19);
    check(start===i*8 && end===(i+1)*8 && stamp===expected,'timing at cue '+(i+1));
    check(normal(text) && normal(text)===normal(words),'transcript at cue '+(i+1));
  });
  return 'EV101-M3-L1 · 16 loaded English cues match the timed campus transcript from 00:00 to 02:08';
}

module.exports={verifyEV101Captions,checkEV101Cues};
if (require.main===module) {
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try {
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyEV101Captions(page));
    } finally { await browser.close(); }
  })().catch(error=>{console.error(error);process.exitCode=1;});
}
