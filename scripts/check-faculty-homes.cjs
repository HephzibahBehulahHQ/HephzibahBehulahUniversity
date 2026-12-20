async function verifyFacultyPages(t){
for(let width of [320,1440]){
await t.setViewportSize({width,height:860});
let counts=await t.evaluate(()=>{
let total=[0,0,0,0];
for(let f of window.HB_CURRICULUM.faculties){
history.replaceState(null,'','#/faculty/'+f.id);render();
let home=document.querySelector('[data-faculty="'+f.id+'"]');
if(!home||!home.querySelector('h1').innerText.includes(f.brand)||!home.querySelector('[data-member]'))throw Error(f.id);
let link=k=>{if(!home.querySelector('a[href="#/'+k+'"]'))throw Error(k)};
total[0]++;
for(let d of f.departments){link('department/'+d.id);total[1]++;for(let c of d.courses){link('course/'+c.id);total[2]++;for(let m of c.modules){link('module/'+c.id+'/'+m.id);total[3]++}}}
home.querySelectorAll('details').forEach(e=>e.open=true);
if(document.documentElement.scrollWidth>innerWidth+1)throw Error('overflow '+f.id+' '+document.documentElement.scrollWidth);
}
return total});
await t.locator('.faculty-access [data-member]').click();await t.locator('dialog[open]').first().waitFor();await t.keyboard.press('Escape');console.log(width,counts)
}
return 'faculty pages passed'
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyFacultyPages(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
