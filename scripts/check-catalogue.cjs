async function verifyCatalogue(t){
  const check=(v,m)=>{if(!v)throw Error(m)};
  const cards=t.locator('#results .card');
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:840});
    await t.evaluate(()=>location.hash='/catalogue');
    await t.locator('#reset-courses').click();
    check(await cards.count()===50,'Catalogue count');
    await t.locator('#self-study').check();
    const available=await cards.count();
    check(available>=16&&await t.evaluate(()=>[...document.querySelectorAll("#results .card")].every(a=>a.innerText.includes("modules ready"))&&document.querySelectorAll("#results .card").length===all.filter(({c})=>c.id==="EE101"||c.modules.some(m=>units[m.id])).length),'Study availability '+available);
    await t.locator('#with-film').check();
    check(await cards.count()===await t.evaluate(()=>new Set(window.stories.map(e=>e.id.split('-')[0])).size),'Film availability');
    await t.selectOption('#faculty-filter','elektroniker');
    check(await cards.count()===1,'Electrical video');
    await t.locator('#with-film').uncheck();
    await t.selectOption('#level-filter','Foundation');
    await t.fill('#query','drawing conventions');
    check(await cards.count()===1&&await cards.first().getAttribute('href')==='#/course/EE102','Match module');
    await cards.first().click();
    await t.locator('.study-path').waitFor();
    await t.goBack();
    await t.locator('#query').waitFor();
    check(await t.inputValue('#query')==='drawing conventions'&&await cards.count()===1,'Preserve filters');
    await t.fill('#query','zzz-no-result');
    check(await cards.count()===0&&await t.locator('#results .empty').isVisible(),'Empty state');
    await t.locator('#reset-courses').press('Enter');
    check(await cards.count()===50&&await t.evaluate(()=>document.activeElement.id==='query'&&document.documentElement.scrollWidth<=innerWidth+1),'Reset, focus or width');
    console.log(width,available);
  }
  return 'Catalogue filters, module names, return, reset and keyboard passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyCatalogue(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
