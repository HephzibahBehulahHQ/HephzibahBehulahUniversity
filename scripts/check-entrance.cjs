async function verifyFacultyGates(p,base){
p.setDefaultTimeout(5000);
for(let width of [1440,390]){
await p.setViewportSize({width,height:850});await p.goto(base,{waitUntil:'domcontentloaded'});
let brands=p.locator('.hb-top .hb-brand');await brands.first().waitFor();
if(await brands.count()!==5||await p.locator('.hb-brand:is(a,button,[tabindex]),.hb-brand :is(a,button,[tabindex])').count())throw Error('Interactive brand on first gate');
for(let i=0;i<5;i++){await brands.nth(i).click();if(p.url()!==base||await p.locator('dialog[open]').count())throw Error('Unexpected first gate action')}
await p.locator('.hb-arrow:visible').last().click();await p.waitForURL(base+'hbu');let links=p.locator('.cinema-motto a');await links.first().waitFor();if(await links.count()!==5)throw Error('Missing faculty link');
let ids=await p.evaluate(()=>window.HB_CURRICULUM.faculties.map(f=>f.id));
for(let i=0;i<5;i++){let l=links.nth(i);await l.click();await p.waitForURL(base+'hbu#/faculty/'+ids[i]);await p.waitForFunction(()=>!document.querySelector('.cinema-motto')&&document.querySelector('#app h1')&&!document.body.innerText.includes('That page was not found'));if(await p.locator('[data-faculty="'+ids[i]+'"] .faculty-path').count()!==5)throw Error('Missing department');await p.goBack();await links.first().waitFor()}
console.log(width,ids,await p.evaluate(()=>[innerWidth,document.documentElement.scrollWidth,innerHeight,document.documentElement.scrollHeight]))}}
module.exports={verifyFacultyGates};
if(require.main===module){
 const {chromium}=require('playwright-core');
 (async()=>{
 const b=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
 try{await verifyFacultyGates(await b.newPage(),new URL('/',process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/').href)}
 finally{await b.close()}
 })().catch(e=>{console.error(e);process.exitCode=1})
}