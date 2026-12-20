'use strict';
const {deepStrictEqual,strictEqual}=require('node:assert');
const {lessons,lists,channel}=require('./check-classroom-links.cjs');

function checkOrder(actual,expected,label){
  deepStrictEqual(actual,expected,label+' order or membership mismatch. Observed '+JSON.stringify(actual));
}

async function verifyPublic(page){
  const ids=Object.values(lists);
  strictEqual(new Set(ids).size,5);
  strictEqual(ids.length,5);
  strictEqual(new Set(lessons.map(row=>row[3])).size,lessons.length);
  for(const row of lessons)if(!lists[row[2]])throw Error('Missing faculty for '+row[1]);
  await page.goto(channel,{waitUntil:'domcontentloaded'});
  const reject=page.getByRole('button',{name:/^(Reject all|Alle ablehnen)$/i}).first();
  try{await reject.waitFor({state:'visible',timeout:5500})}
  catch(error){if(error.name!=='TimeoutError')throw error}
  if(await reject.isVisible())await reject.click();
  await page.getByRole('heading',{name:'Hephzibah Behulah University • Five Faculties',exact:true}).waitFor({timeout:15000});
  const home=await page.locator('a[href^="/playlist?list="]:visible').evaluateAll(nodes=>nodes.map(a=>new URL(a.href).searchParams.get('list')));
  checkOrder(home,ids,'University Home');
  for(const [faculty,id] of Object.entries(lists)){
    const expected=lessons.filter(row=>row[2]===faculty).map(row=>[row[3],row[1]]);
    if(!expected.length)throw Error('Empty faculty '+faculty);
    await page.goto('https://www.youtube.com/playlist?list='+id,{waitUntil:'domcontentloaded'});
    // Only lesson title links carry the code. Ignore thumbnail and Play all links.
    const titles=page.locator('a[href^="/shorts/"]:visible,a[href^="/watch?"]:visible').filter({hasText:/[A-Z]+[0-9]+-M[0-9]+-L[0-9]+/});
    await titles.nth(expected.length-1).waitFor({timeout:12000});
    const actual=await titles.evaluateAll(nodes=>nodes.map(a=>{
      const url=new URL(a.href);
      return [url.searchParams.get('v')||url.pathname.split('/')[2],a.innerText.match(/[A-Z]+[0-9]+-M[0-9]+-L[0-9]+/)[0]];
    }));
    checkOrder(actual,expected,faculty);
  }
  return 'University Home order and '+lessons.length+' coded lessons across five public playlists passed';
}
module.exports={verifyPublic,checkOrder};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium'});
    try{console.log(await verifyPublic(await browser.newPage({locale:'en-US',viewport:{width:1600,height:950}})))}
    finally{await browser.close()}
  })().catch(error=>{console.error(error);process.exitCode=1});
}
