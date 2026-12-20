async function verifyEntrance(t){
const assert=(v,msg)=>{if(!v)throw Error(msg)};
await t.evaluate(()=>location.hash='/');
await t.waitForSelector('.hbu-motto');
await t.locator('.identity img').evaluate(i=>i.decode());
assert(await t.locator('.identity img').evaluate(i=>i.naturalWidth===800),'avatar');
assert((await t.textContent('.hbu-motto'))==='⚡ Elektroniker | 📈 Trading | 🤖 AI | ✝️ Evangelist | 🏛️ Politics','motto');
assert(await t.locator('.doors a[href="https://www.youtube.com/@HephzibahBehulahUniversity"]').count()===1,'channel');
const total=await t.evaluate(()=>window.stories.length);
assert(await t.locator('.doors a[href="#/films"]').innerText()==='▶ Watch all '+total+' videos','count');
const fit=async()=>assert(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'layout');
for(const width of [320,390,768,1440]){
await t.setViewportSize({width,height:800});await fit();await t.click('#theme');await fit();
}
await t.click('.doors a[href="#/films"]');await t.waitForSelector('.hbu-index');
const chapters=await t.evaluate(()=>window.stories.map(e=>{
const details=document.querySelector('[data-film="'+e.key+'"]');details.open=true;
return [...details.querySelectorAll('button')].map((b,i)=>b.dataset.play===e.key&&Number(b.dataset.start)===i*8&&b.textContent.includes(e.scenes[i][0]));
}));
assert(chapters.length===total&&chapters.every(a=>a.length===16&&a.every(Boolean)),'chapters');
for(const width of [320,1440]){
await t.setViewportSize({width,height:800});await fit();
await t.locator('[data-film="ribbons"] button').last().press('Enter');
await t.waitForFunction(()=>{const v=document.querySelector('.screen-dialog video');return v?.currentTime>=119.9&&v.currentSrc.endsWith('/ribbons.mp4')});
await t.keyboard.press('Escape');await t.waitForSelector('.screen-dialog video',{state:'detached'});
}
return total+' films, '+chapters.flat().length+' chapter links, logo, motto, theme toggle, keyboard seek and close passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyEntrance(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
